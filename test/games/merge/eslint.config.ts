/// <reference types="node" />

import { staticOop } from 'static-oop-for-aot'
import nativeMethods from '@lilysandros/eslint-plugin-native-methods'

const options = {
  parserOptions: { project: './tsconfig.json', tsconfigRootDir: import.meta.dirname },
  rules: {
    'static-oop/closed-world': false,
    'static-oop/no-reflection': false,
    '@typescript-eslint/no-unused-vars': true,
    'jsdoc/no-undefined-types': true,
    'jsdoc/require-throws-type': true,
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
  ...staticOop({ ...options, files: ['src/**/*.ts'] }),
  ...staticOop({
    ...options,
    files: ['src/**/*.tsx'],
    allowDefaultFunction: true,
  }),
  {
    ...nativeMethods.configs.recommended,
    files: ['src/**/*.ts', 'src/**/*.tsx'],
  },
  { rules: { '@typescript-eslint/no-extraneous-class': 'off' } },
]
