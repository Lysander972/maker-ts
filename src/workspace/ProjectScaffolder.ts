import assert from 'node:assert/strict'
import { GameCommands } from './GameCommands.ts'
import { GameConfiguration } from './GameConfiguration.ts'
import { resolve } from 'node:path'
import { promises, existsSync, writeFileSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import ts from 'typescript'
import { MakerPackage } from './MakerPackage.ts'
import { Dict, Option } from 'static-oop-for-aot'
import { z } from 'zod'

interface PackageFields {
  scripts: Option<Map<string, string>>
  dependencies: Option<Map<string, string>>
  devDependencies: Option<Map<string, string>>
}
interface SdkCompilerOptions {
  readonly types: readonly string[]
}
interface SdkProject {
  readonly compilerOptions: SdkCompilerOptions
  readonly include: Option<readonly string[]>
}

/**
 * @need implementation: impl-scaffold-complete
 */
export class ProjectScaffolder {
  private readonly base: URL = MakerPackage.locate()
  /**
   * 仅替换有闭合标记的模板段。原文缺少标记或标记不完整时在末尾追加。
   * @need implementation: impl-scaffold-complete
   */
  public static updateGuide(root: string, template: string): void {
    const path: string = resolve(root, 'AGENTS.md')
    const original: string = existsSync(path) ? readFileSync(path, 'utf8') : ''
    const previous: string = ProjectScaffolder.stripBlock(
      original,
      ProjectScaffolder.policyBegin,
      ProjectScaffolder.policyEnd,
    )
    const begin: string = '<!-- maker-ts:begin -->'
    const end: string = '<!-- maker-ts:end -->'
    let start: number = -1
    let finish: number = -1
    let offset: number = 0
    for (const line of previous.split('\n')) {
      const marker: string = line.endsWith('\r') ? line.slice(0, -1) : line
      if (marker === begin) start = offset
      if (marker === end && start >= 0) {
        finish = offset
        break
      }
      offset += line.length + 1
    }
    const block: string = template.trimEnd()
    const next: string =
      start >= 0 && finish >= 0
        ? previous.slice(0, start) + block + previous.slice(finish + end.length)
        : previous + (previous.length === 0 || previous.endsWith('\n') ? '' : '\n') + block + '\n'
    if (next !== original) writeFileSync(path, next)
  }

  private static readonly policyBegin: string = '<!-- >>> TapTap Maker managed AGENTS policy'
  private static readonly policyEnd: string = '<!-- <<< TapTap Maker managed AGENTS policy <<< -->'
  private static readonly ignoreBegin: string = '# >>> TapTap Maker AI dev kit (local only) >>>'
  private static readonly ignoreEnd: string = '# <<< TapTap Maker AI dev kit (local only) <<<'
  private static readonly originalPaths: readonly string[] = [
    'engine-docs',
    'examples',
    'templates',
    'urhox-libs',
    '.emmylua',
    '.maker/ai-dev-kit-version.json',
    'tools/install.sh',
    'tools/install.ps1',
  ]

  /**
   * @need implementation: impl-maker-takeover
   */
  public static isWorkspace(root: string): boolean {
    return (
      existsSync(resolve(root, 'tsconfig.json')) && existsSync(resolve(root, 'tsconfig.node.json'))
    )
  }

  private static readonly permissionError: z.ZodType<object> = z.object({
    code: z.enum(['EPERM', 'EACCES', 'EROFS']),
  })

  public static residue(root: string): string[] {
    const found: string[] = ProjectScaffolder.originalPaths.filter((path: string): boolean =>
      existsSync(resolve(root, path)),
    )
    const ignore: string = resolve(root, '.gitignore')
    if (existsSync(ignore) && readFileSync(ignore, 'utf8').includes(ProjectScaffolder.ignoreBegin))
      found.push('.gitignore')
    const guide: string = resolve(root, 'AGENTS.md')
    if (existsSync(guide) && readFileSync(guide, 'utf8').includes(ProjectScaffolder.policyBegin))
      found.push('AGENTS.md')
    const skills: string = resolve(root, '.agents/skills')
    if (existsSync(skills)) {
      for (const name of readdirSync(skills)) {
        const path: string = '.agents/skills/' + name + '/SKILL.md'
        const file: string = resolve(root, path)
        if (!existsSync(file)) continue
        const text: string = readFileSync(file, 'utf8')
        if (
          text.includes('maker_build_current_directory') ||
          text.includes('mcp__taptap') ||
          text.includes('mcp__maker') ||
          text.includes('TapTap Maker MCP')
        )
          found.push(path)
      }
    }
    // examples、templates 和 tools 也是常见用户目录，仅在确有开发套件来源时清理。
    if (
      !found.some(
        (path: string): boolean =>
          !['examples', 'templates', 'tools/install.sh', 'tools/install.ps1'].includes(path),
      )
    )
      return []
    return found
  }

  /**
   * @need implementation: impl-maker-takeover
   */
  public static async cleanOriginal(root: string, cloud: boolean): Promise<void> {
    for (const path of ProjectScaffolder.residue(root)) {
      if (path === 'AGENTS.md' || path === '.gitignore') continue
      const target: string = path.startsWith('.agents/skills/')
        ? path.slice(0, -'/SKILL.md'.length)
        : path
      // 云端宿主可能禁止删除挂载的开发套件，继续清理其余项目。
      await promises
        .rm(resolve(root, target), { recursive: true, force: true })
        .catch((error: unknown): void => {
          if (!cloud || !ProjectScaffolder.permissionError.safeParse(error).success) throw error
        })
    }
  }

  private static readonly manifest: z.ZodType<object> = z.record(z.string(), z.json())
  private static readonly fields: z.ZodType<Map<string, string>> = z
    .record(z.string(), z.string())
    .transform(Dict.entries)
    .transform((items: readonly [string, string][]): Map<string, string> => new Map(items))
  private static readonly packageFields: z.ZodType<PackageFields> = z.object({
    scripts: ProjectScaffolder.fields.optional().transform(Option.fromUndefined),
    dependencies: ProjectScaffolder.fields.optional().transform(Option.fromUndefined),
    devDependencies: ProjectScaffolder.fields.optional().transform(Option.fromUndefined),
  })
  /**
   * @need implementation: impl-check-stages
   */
  public static checkStages(this: void, root: string): string[] {
    const file: string = resolve(root, 'package.json')
    if (!existsSync(file)) return []
    const fields: PackageFields = ProjectScaffolder.packageFields.parse(
      JSON.parse(readFileSync(file, 'utf8')),
    )
    if (fields.scripts.isNone() || fields.devDependencies.isNone()) return []
    return GameCommands.stages(fields.scripts.value, fields.devDependencies.value)
  }

  private static readonly sdkFields: z.ZodType<SdkProject> = z.looseObject({
    compilerOptions: z.looseObject({ types: z.array(z.string()).default([]) }).prefault({}),
    include: z.array(z.string()).optional().transform(Option.fromUndefined),
  })

  /**
   * @need implementation: impl-maker-takeover
   */
  public static migratePackage(file: string, template: string, workspace: boolean): void {
    const current: object = ProjectScaffolder.manifest.parse(JSON.parse(readFileSync(file, 'utf8')))
    let next: object = current
    const fields: PackageFields = ProjectScaffolder.packageFields.parse(current)
    if (!workspace) {
      const game: PackageFields = ProjectScaffolder.packageFields.parse(JSON.parse(template))
      fields.scripts = ProjectScaffolder.mergeFields(game.scripts, fields.scripts)
      fields.devDependencies = ProjectScaffolder.mergeFields(
        game.devDependencies,
        fields.devDependencies,
      )
      next = { ...current, type: 'module' }
    }
    if (fields.scripts.isSome()) {
      const scripts: Map<string, string> = fields.scripts.value
      if (
        Option.fromUndefined(scripts.get('sync-sdk')).mapOr(
          false,
          (value: string): boolean => value === 'maker-ts sync-sdk',
        )
      ) {
        scripts.delete('sync-sdk')
      }
      next = { ...next, scripts: Dict.fromEntries(scripts) }
    }
    for (const [name, items] of new Map<string, Option<Map<string, string>>>([
      ['dependencies', fields.dependencies],
      ['devDependencies', fields.devDependencies],
    ])) {
      if (items.isNone()) continue
      items.value.delete('@taptap/maker-mcp')
      next = { ...next, ...Dict.fromEntries([[name, Dict.fromEntries(items.value)]]) }
    }
    if (JSON.stringify(next) !== JSON.stringify(current))
      writeFileSync(file, JSON.stringify(next, null, 2) + '\n')
  }

  private static mergeFields(
    defaults: Option<Map<string, string>>,
    current: Option<Map<string, string>>,
  ): Option<Map<string, string>> {
    if (defaults.isNone()) return current
    const merged: Map<string, string> = new Map(defaults.value)
    if (current.isSome()) for (const [key, value] of current.value) merged.set(key, value)
    return Option.Some(merged)
  }

  /**
   * @need implementation: impl-maker-takeover
   */
  public static migrateSdk(root: string): void {
    for (const [name, required] of new Map<string, readonly string[]>([
      ['tsconfig.json', GameConfiguration.gameTypes],
      ['tsconfig.node.json', GameConfiguration.nodeTypes],
    ])) {
      const file: string = resolve(root, name)
      if (!existsSync(file)) continue
      const config: SdkProject = ProjectScaffolder.sdkFields.parse(
        ts.readConfigFile(file, (path: string): string => readFileSync(path, 'utf8')).config,
      )
      const types: readonly string[] = config.compilerOptions.types
      const legacy: string = '.maker/sdk/**/*.ts'
      const resources: string = '.maker/types/**/*.d.ts'
      const includes: Option<readonly string[]> = config.include
      const addHooks: boolean =
        name === 'tsconfig.node.json' &&
        includes.mapOr(
          false,
          (paths: readonly string[]): boolean => !paths.includes(GameConfiguration.hookSources),
        )
      if (
        !addHooks &&
        required.every((type: string): boolean => types.includes(type)) &&
        !includes.mapOr(
          false,
          (paths: readonly string[]): boolean =>
            paths.includes(legacy) || paths.includes(resources),
        )
      )
        continue
      const options: SdkCompilerOptions = {
        ...config.compilerOptions,
        types: [...new Set([...types, ...required])],
      }
      const { include, ...project }: SdkProject = config
      const next: object = {
        ...project,
        compilerOptions: options,
        ...(include.isSome()
          ? {
              include: [...include.value, ...(addHooks ? [GameConfiguration.hookSources] : [])]
                .filter((path: string): boolean => path !== legacy)
                .map((path: string): string =>
                  path === resources ? '_build/types/**/*.d.ts' : path,
                ),
            }
          : {}),
      }
      writeFileSync(file, JSON.stringify(next, null, 2) + '\n')
    }
    for (const path of [
      '.maker/sdk',
      '.maker/types/api',
      '.maker/types/ui',
      '.maker/types/index.d.ts',
      '.maker/types/maker-sdk.d.ts',
      '.maker/types/maker-operators.d.ts',
      '.maker/types/maker-ui.d.ts',
    ])
      rmSync(resolve(root, path), { recursive: true, force: true })
  }

  public static mergeIgnore(root: string, template: string): void {
    const file: string = resolve(root, '.gitignore')
    const current: string = existsSync(file) ? readFileSync(file, 'utf8') : ''
    const lines: Set<string> = new Set(
      ProjectScaffolder.stripBlock(
        current,
        ProjectScaffolder.ignoreBegin,
        ProjectScaffolder.ignoreEnd,
      )
        .replaceAll('\r\n', '\n')
        .trimEnd()
        .split('\n'),
    )
    for (const line of ['.maker-mcp', '.maker-mcp/', '/.maker-mcp', '/.maker-mcp/'])
      lines.delete(line)
    for (const line of template.trimEnd().split('\n')) lines.add(line)
    lines.add('!/.maker-mcp/')
    lines.add('!/.maker-mcp/config.json')
    const next: string = [...lines].join('\n').trimStart() + '\n'
    if (current !== next) writeFileSync(file, next)
  }

  private static stripBlock(input: string, open: string, close: string): string {
    let text: string = input
    let begin: number = text.indexOf(open)
    while (begin >= 0) {
      const end: number = text.indexOf(close, begin + open.length)
      if (end < 0) break
      const tail: string = text.slice(end + close.length)
      const skip: number = tail.startsWith('\r\n') ? 2 : tail.startsWith('\n') ? 1 : 0
      text = text.slice(0, begin) + tail.slice(skip)
      begin = text.indexOf(open, begin)
    }
    return text
  }

  /**
   * @need implementation: impl-pnpm
   * @need implementation: impl-requirements-trace
   * @need implementation: impl-game-jscpd
   * @need implementation: impl-asset-build
   */
  public static readonly templates: readonly string[] = [
    '.jscpd.json',
    '.project/assets.json',
    '.project/project.json',
    '.project/settings.json',
    '.project/i18n.json',
    '.project/resources.json',
    'src/main.ts',
    'test/main.test.ts',
    'test/project.test.ts',
    'docs/requirements/index.rst',
    'docs/requirements/sources/game.rst',
    'docs/architecture/model.c4',
    'docs/requirements/ubproject.toml',
    '.gitattributes',
    '.githooks/pre-commit',
    'AGENTS.md',
    ...[
      'LICENSE',
      'README.md',
      'lua-ui-to-json/LICENSE',
      'lua-ui-to-json/SKILL.md',
      'lua-ui-to-json/references/conversion.md',
      'lua-ui-to-json/references/diagnostics.md',
      'lua-ui-to-json/references/nanovg.md',
      'maker-game-change/SKILL.md',
      'maker-hd2d-scene-workflow/SKILL.md',
      'maker-i18n-workflow/SKILL.md',
      'maker-project-check/SKILL.md',
      'maker-scene-furniture-workflow/SKILL.md',
      'maker-scene-furniture-workflow/assets/royal-room-recipe.json',
      'maker-scene-furniture-workflow/references/game-integration.md',
      'maker-scene-furniture-workflow/references/recipe.md',
      'maker-sdk-lookup/SKILL.md',
      'maker-sprite-stack-workflow/SKILL.md',
      'maker-ui-bbox-workflow/SKILL.md',
      'maker-ui-workflow/SKILL.md',
      'maker-ui-workflow/references/recognition.md',
      'maker-ui-workflow/references/layout.md',
      'maker-ui-workflow/references/responsive.md',
      'maker-ui-workflow/references/workflow.md',
      'seedream-ui-workflow/SKILL.md',
      'taptap-maker-dev-kit-guide/SKILL.md',
      'taptap-maker-local/SKILL.md',
      'taptap-maker-local/references/assets.md',
      'taptap-maker-local/references/dev-kit.md',
      'taptap-maker-local/references/diagnostics.md',
      'taptap-maker-local/references/git.md',
      'taptap-maker-local/references/initialize.md',
      'taptap-maker-local/references/preview-windows.md',
      'taptap-maker-local/references/preview.md',
      'taptap-maker-local/references/project.md',
      'taptap-maker-local/references/ui-motion.md',
      'taptap-maker-local/references/validation.md',
      'taptap-maker-plugin-lifecycle/SKILL.md',
      'taptap-maker-plugin-lifecycle/agents/openai.yaml',
      'ui-split/SKILL.md',
      'ui-split/scripts/prompts.json',
      'update-taptap-mcp/SKILL.md',
    ].map((file: string): string => '.agents/skills/' + file),
  ]
  /**
   * @need implementation: impl-scaffold-complete
   * @need implementation: impl-official-configuration
   */
  public create(): ReadonlyMap<string, string> {
    const files: Map<string, string> = new Map([
      ['package.json', MakerPackage.gameManifest()],
      ['.gitignore', readFileSync(MakerPackage.gameIgnore(), 'utf8').replaceAll('\r\n', '\n')],
      ['tsconfig.json', GameConfiguration.game],
      ['tsconfig.node.json', GameConfiguration.node],
      ['test/tsconfig.json', GameConfiguration.nodeProject],
      ['.githooks/tsconfig.json', GameConfiguration.nodeProject],
      ['GLOSSARY.toml', this.read('GLOSSARY.toml')],
      ['eslint.config.ts', GameConfiguration.eslint()],
    ])
    for (const path of ProjectScaffolder.templates)
      files.set(path, this.read('templates/game/' + path))
    // 工具内部文件和示例禁止下发到游戏工作区。
    for (const path of files.keys()) {
      assert(
        !path.startsWith('.maker/') && !path.startsWith('config/') && !path.startsWith('examples/'),
        '工作区交付清单包含工具专用路径 ' + path,
      )
    }
    return files
  }
  private read(path: string): string {
    return readFileSync(new URL(path, this.base), 'utf8').replaceAll('\r\n', '\n')
  }
}
