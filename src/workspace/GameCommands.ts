import { Dict, Option } from 'static-oop-for-aot'

/**
 * @need implementation: impl-maker-c4-architecture
 * @need implementation: impl-pnpm
 */
export class GameCommands {
  public readonly name: string
  public readonly description: string
  public readonly script: string

  private constructor(name: string, description: string, script: string = 'maker-ts ' + name) {
    this.name = name
    this.description = description
    this.script = script
  }

  public static readonly init: GameCommands = new GameCommands(
    'init',
    '初始化工程、新建或绑定项目。',
  )
  public static readonly check: GameCommands = new GameCommands(
    'check',
    '检查工程及项目启用的 ESLint、Prettier 阶段。',
  )
  public static readonly types: GameCommands = new GameCommands(
    'check:types',
    '在内存中检查类型、编译契约和界面。',
  )
  public static readonly eslint: GameCommands = new GameCommands(
    'check:eslint',
    '按工程 ESLint 配置检查源码。',
    'eslint .',
  )
  public static readonly prettier: GameCommands = new GameCommands(
    'check:prettier',
    '检查游戏源码、测试和 ESLint 配置的排版。',
    'prettier --check "src/**/*.{ts,tsx}" "test/**/*.ts" eslint.config.ts --no-error-on-unmatched-pattern',
  )
  public static readonly duplicates: GameCommands = new GameCommands(
    'check:duplicates',
    '按 .jscpd.json 检查 src/ 下的 TypeScript 重复代码。',
    'jscpd --config .jscpd.json src',
  )
  public static readonly architecture: GameCommands = new GameCommands(
    'check:architecture',
    '核对架构图与实际依赖。',
  )
  public static readonly build: GameCommands = new GameCommands(
    'build',
    '编译 TS、TSX 和资源，写入构建产物。',
  )
  public static readonly watch: GameCommands = new GameCommands(
    'build:watch',
    '立即构建，随后监听文件变化并重新构建。',
  )
  public static readonly test: GameCommands = new GameCommands(
    'test',
    '运行 Node 单元测试。',
    'node --import=tsx --test test/*.test.ts',
  )
  public static readonly runtime: GameCommands = new GameCommands(
    'test:runtime',
    '在内存中运行游戏断言。',
  )
  public static readonly visual: GameCommands = new GameCommands(
    'test:visual',
    '运行图形预览，保存截图和报告。',
  )
  public static readonly graph: GameCommands = new GameCommands(
    'requirements:build',
    '构建需求图。',
    'requirements-trace build local',
  )
  public static readonly audit: GameCommands = new GameCommands(
    'requirements:audit',
    '核对需求 ID 和追踪关系。',
    'requirements-trace check',
  )
  public static readonly maker: GameCommands = new GameCommands(
    'maker',
    '调用 Maker 服务，使用 -- 传递子命令。',
  )

  public static readonly all: readonly GameCommands[] = [
    GameCommands.init,
    GameCommands.check,
    GameCommands.types,
    GameCommands.eslint,
    GameCommands.prettier,
    GameCommands.duplicates,
    GameCommands.architecture,
    GameCommands.build,
    GameCommands.watch,
    GameCommands.test,
    GameCommands.runtime,
    GameCommands.visual,
    GameCommands.graph,
    GameCommands.audit,
    GameCommands.maker,
  ]

  /**
   * @need implementation: impl-check-stages
   */
  public static stages(
    scripts: ReadonlyMap<string, string>,
    dependencies: ReadonlyMap<string, string>,
  ): string[] {
    const enabled: string[] = []
    for (const command of [GameCommands.eslint, GameCommands.prettier]) {
      const stage: string = command.name.slice('check:'.length)
      const script: Option<string> = Option.fromUndefined(scripts.get(command.name))
      if (dependencies.has(stage) && script.isSome() && script.value === command.script)
        enabled.push(stage)
    }
    return enabled
  }

  public static scripts(): object {
    return Dict.fromEntries(
      GameCommands.all.map((command: GameCommands): [string, string] => [
        command.name,
        command.script,
      ]),
    )
  }

  public static table(): string {
    return [
      '| 命令 | 用途 |',
      '| --- | --- |',
      ...GameCommands.all.map(
        (command: GameCommands): string =>
          '| `' +
          (command === GameCommands.test ? 'npm test' : 'npm run ' + command.name) +
          '` | ' +
          command.description +
          ' |',
      ),
    ].join('\n')
  }
}
