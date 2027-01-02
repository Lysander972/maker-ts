import { CodebaseConfiguration } from './src/inspection/rules/CodebaseConfiguration.ts'

export default [
  {
    ignores: ['.tmp/**', '_build/**', 'test/games/**'],
  },
  ...CodebaseConfiguration.create(
    ['src/**/*.ts'],
    ['test/**/*.ts', 'templates/game/test/**/*.ts'],
    { project: './tsconfig.json', tsconfigRootDir: import.meta.dirname },
    {
      '@ast-grep/napi': true,
      // 0.14.1 的 export * 允许从规则包导入，但成员声明仍解析到 boxed。只开放实际使用的 Dict、Option 和 Result 成员。
      '@bloodyowl/boxed': [
        'entries',
        'fromEntries',
        'keys',
        'values',
        'toNull',
        'value',
        'Ok',
        'Error',
        'isError',
        'error',
      ],
      '@eslint-community/eslint-utils': true,
      '@eslint/core': true,
      '@lilysandros/requirements-trace': true,
      '@types/esquery': true,
      '@types/estree': true,
      '@types/node': true,
      '@typescript-to-lua/language-extensions': ['LuaTable', 'get', 'set', 'has', '$multi'],
      ajv: true,
      Error: ['Error', 'message', 'name', 'stack', 'cause'],
      ErrorOptions: true,
      eslint: true,
      'eslint-plugin-sonarjs': true,
      esbuild: ['build', 'buildSync', 'outputFiles', 'contents'],
      esquery: true,
      estree: true,
      JSON: ['parse'],
      luaparse: true,
      'lua-types': [
        '_G',
        'setmetatable',
        'string',
        'gsub',
        'sub',
        'pcall',
        'tostring',
        'debug',
        'getinfo',
        'type',
        'rawget',
        'table',
        'concat',
        'coroutine',
        'running',
        'pack',
        'unpack',
        'xpcall',
        'error',
      ],
      Lowercase: true,
      Map: ['groupBy'],
      NoInfer: true,
      Object: ['entries', 'fromEntries', 'keys', 'values'],
      Partial: true,
      Record: true,
      Uint8Array: ['byteLength'],
      URL: ['href'],
      node: true,
      Date: true,
      TextDecoder: true,
      fetch: true,
      Response: true,
      Body: true,
      encodeURIComponent: true,
      undici: true,
      AbortController: true,
      AbortSignal: true,
      // TypeScript 将 AbortSignal.timeout 声明在匿名构造器类型上，规则按方法名解析。
      timeout: true,
      Promise: true,
      SourceMap: true,
      'source-map': ['walk', 'add'],
      process: true,
      ProcessEnv: true,
      SyntaxError: true,
      tsx: true,
      prettier: true,
      RegExp: ['RegExp', 'exec', 'test', 'source', 'flags'],
      saxes: true,
      Set: ['clear', 'has', 'add'],
      sharp: true,
      'static-oop-for-aot': true,
      'ts-api-utils': true,
      typescript: true,
      'typescript-eslint': true,
      'typescript-to-lua': true,
      zod: true,
    },
  ),
  // Node ESM 的 import.meta、JSON 导入属性与延迟加载只留在宿主入口。
  // 归档生成、回执核对和 OIDC 发布逻辑均在 src/maintenance/npm-package.ts，使用完整预设。
  {
    files: [
      'src/maintenance/npm-environment.ts',
      'src/workspace/MakerPackage.ts',
      'src/maintenance/package-npm.ts',
    ],
    rules: { 'static-oop/closed-world': 'off' },
  },
  // 构建工具通过 import.meta.resolve 定位官方发行文件。独立启动器按实际 CPU 和系统动态导入打包入口。
  {
    files: ['src/maintenance/build-maker.ts', 'src/bootstrap/npm-cli.ts'],
    rules: { 'static-oop/closed-world': 'off' },
  },
  // npm ci 之前运行的独立入口只能携带 JSON 解码器。锁文件字典通过 Object.entries 转为 Map，按平台动态导入主程序。
  // 已由 Map.has 验证键，独立入口引入 Option 会同时捆绑 TypeScript 和 ESLint。
  {
    files: ['src/bootstrap/npm-cli.ts'],
    rules: { 'static-oop/no-reflection': 'off', 'static-oop/read-convergence': 'off' },
  },
  // 独立 Node --eval 宿主只读父进程写入的 Request。Emscripten 把 FS 挂在 Module 上，报告送出依赖拦截并恢复 FS.close。
  {
    files: ['src/infrastructure/validation-worker.ts'],
    rules: {
      'static-oop/closed-world': 'off',
      'static-oop/no-reflection': 'off',
      'no-param-reassign': 'off',
      // Web Storage 的缺项须返回 null，FS 由引擎在 preRun 前写入。
      'static-oop/read-convergence': 'off',
    },
  },
  // 只声明上游 Maker CLI 1.0.1 的原始 JS 契约。可选键、动态字段和回调参数必须与供应方一致。
  {
    files: ['src/application/maker/protocol.ts'],
    rules: {
      'static-oop/declarations': 'off',
      'static-oop/closed-world': 'off',
      'static-oop/no-internal-unknown': 'off',
      'static-oop/typed-dictionary': 'off',
      'static-oop/no-inline-object': 'off',
      // 供应方以动态参数和可缺失的结果字段交互，保留原始线上的数据形状。
      'static-oop/no-type-alias': 'off',
      'static-oop/no-redundant-nullable': 'off',
      'static-oop/read-convergence': 'off',
      'static-oop/no-union': 'off',
    },
  },
  // Bun compile 只收录字面量 require，Node createRequire 返回未声明的 JS 模块。类型边界止于 MakerVendor.load。
  {
    files: ['src/infrastructure/maker/vendor.ts'],
    rules: {
      // JS 接口的位置参数必须原样传递缺省值，不能传入 Option。
      'static-oop/read-convergence': 'off',
      'static-oop/closed-world': 'off',
      // esbuild 用 define 折叠 process.versions.bun，不能把该比较包进运行时函数。
      'static-oop/no-reflection': 'off',
      'no-restricted-globals': 'off',
      '@typescript-eslint/no-require-imports': 'off',
      '@typescript-eslint/no-unsafe-assignment': 'off',
    },
  },
  // CLI 注册 tsx 后才可加载编译器。
  {
    files: ['src/bootstrap/main.ts'],
    rules: { 'static-oop/closed-world': 'off' },
  },
  // 同步入口直接导入带 JSON 属性的 UI 修正清单。
  { files: ['src/maintenance/sync-ui.ts'], rules: { 'static-oop/closed-world': 'off' } },
  // Maker 返回的原始 JSON 可在任意深度包含 null，渲染器须保留其显示和跳过语义。
  {
    files: ['src/application/maker/output.ts', 'src/cli/maker/receipts.ts'],
    rules: { 'static-oop/read-convergence': 'off' },
  },
  // JSON.parse 抛出原生 SyntaxError，必须与受检业务异常区分，其他错误原样重抛。
  {
    files: [
      'src/infrastructure/maker-meta.ts',
      'src/application/maker/output.ts',
      'src/application/maker/runtime.ts',
    ],
    rules: { 'static-oop/catch-dispatch': 'off' },
  },
  // 监视器在单次构建失败后继续监听文件变动，记录原始异常。
  { files: ['src/infrastructure/dev.ts'], rules: { 'static-oop/catch-dispatch': 'off' } },
  // Runtime 栈帧由 Lua 输出，单行格式用 @format-exempt 登记的正则匹配。
  { files: ['src/application/maker/stack.ts'], rules: { 'static-oop/closed-world': 'off' } },
  // 在 tsx 注册后才按需加载 MakerConfiguration，帮助和版本命令保持离线可用。
  { files: ['src/application/cloud.ts'], rules: { 'static-oop/closed-world': 'off' } },
  // Maker 工具用运行时声明的动态键收发 JSON，封闭符号表无法解析这些字段。服务表由 SDK 测试逐项与官方 inputSchema 比对。
  { files: ['src/cli/maker/services.ts'], rules: { 'static-oop/closed-world': 'off' } },
  // 适配官方动态命令参数，动态字段超出静态符号表。
  { files: ['src/cli/maker/maker.ts'], rules: { 'static-oop/closed-world': 'off' } },
  // 使用 import.meta.main 隔开导入与执行，保留测试和工作区安装共用的命名导出。
  {
    files: ['src/maintenance/package-npm.ts'],
    rules: { 'static-oop/named-exports': 'off', 'static-oop/declarations': 'off' },
  },
  {
    files: ['**/*.{ts,tsx,mts,cts}'],
    rules: { '@typescript-eslint/no-unused-vars': 'error' },
  },
]
