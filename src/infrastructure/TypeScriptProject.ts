import assert from 'node:assert/strict'
import type { Linter } from 'eslint'
import { findPackageJSON } from 'node:module'
import { pathToFileURL } from 'node:url'
import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { posix, dirname } from 'node:path'
import { z } from 'zod'
import type { SourcePackage } from '../inspection/rules/StructuralRules.ts'
import { Dict, Option } from '@bloodyowl/boxed'
import { join, resolve } from 'node:path'
import ts from 'typescript'
import type { Project, ProjectReader, ProjectPackages } from '../inspection/CheckService.ts'

interface GamePolicy {
  readonly staticOop: 'all'
  readonly eslintPlugin: string
}

interface PluginManifest {
  readonly main: string
}

interface PluginConfigs {
  readonly recommended: Linter.Config
}

interface GamePlugin {
  readonly configs: PluginConfigs
}

interface PluginModule {
  readonly default: GamePlugin
}

interface Manifest {
  readonly maker: Option<GamePolicy>
  readonly name: string
  readonly dependencies: Readonly<Record<string, string>>
}

export class TypeScriptProject implements ProjectReader {
  public constructor(private readonly author: Option<(root: string) => Project> = Option.None()) {}
  private readonly system: ts.System = ts.sys

  private static readonly policy: z.ZodType<GamePolicy> = z.object({
    staticOop: z.literal('all'),
    eslintPlugin: z.literal('@lilysandros/eslint-plugin-native-methods'),
  })

  private static readonly manifest: z.ZodType<Manifest> = z.object({
    maker: TypeScriptProject.policy.optional().transform(Option.fromUndefined),
    name: z.string(),
    dependencies: z.record(z.string(), z.string()).default({}),
  })

  /**
   * @module-path-exempt 插件入口由游戏工作区安装的 npm 发行包声明。
   * @need implementation: impl-governance-checker
   */
  private static async gameRules(file: string, policy: GamePolicy): Promise<Linter.Config> {
    const manifestOption: Option<string> = Option.fromUndefined(
      findPackageJSON(policy.eslintPlugin, pathToFileURL(file)),
    )
    assert.ok(manifestOption.isSome())
    const manifest: string = manifestOption.value
    const entry: z.ZodType<PluginManifest> = z.object({ main: z.string() })
    const { main }: PluginManifest = entry.parse(JSON.parse(readFileSync(manifest, 'utf8')))
    const configs: z.ZodType<PluginConfigs> = z.object({
      recommended: z.looseObject({ rules: z.record(z.string(), z.literal('error')) }),
    })
    const plugin: z.ZodType<GamePlugin> = z.object({ configs })
    const schema: z.ZodType<PluginModule> = z.object({ default: plugin })
    const loaded: PluginModule = schema.parse(
      await import(pathToFileURL(resolve(dirname(manifest), main)).href),
    )
    return loaded.default.configs.recommended
  }

  public async packages(root: string, files: readonly string[]): Promise<ProjectPackages> {
    const gameRules: Linter.Config[] = []
    const directories: Set<string> = new Set()
    for (const file of files) {
      let dir: string = posix.dirname(file)
      while (!directories.has(dir)) {
        directories.add(dir)
        if (dir === '.' || dir === '..') break
        dir = posix.dirname(dir)
      }
    }
    const packages: SourcePackage[] = []
    for (const dir of directories) {
      const name: string = join(root, dir, 'package.json')
      if (!existsSync(name)) continue
      const manifest: Manifest = TypeScriptProject.manifest.parse(
        JSON.parse(readFileSync(name, 'utf8')),
      )
      if (dir === '.' && manifest.maker.isSome())
        gameRules.push(await TypeScriptProject.gameRules(name, manifest.maker.value))
      packages.push({
        rootRelativePath: dir,
        name: manifest.name,
        dependencies: Dict.keys(manifest.dependencies),
      })
    }
    return { packages, gameRules }
  }

  public scripts(root: string): ReadonlyMap<string, string> {
    const scripts: Map<string, string> = new Map()
    const visit: (directory: string) => void = (directory: string): void => {
      for (const entry of readdirSync(join(root, directory), { withFileTypes: true })) {
        const name: string = posix.join(directory, entry.name)
        if (entry.isDirectory()) {
          if (
            entry.name !== 'node_modules' &&
            entry.name !== '.tmp' &&
            !(
              ['scripts', 'built-assets'].includes(entry.name) &&
              existsSync(join(root, directory, 'tsconfig.json'))
            ) &&
            !['.git', '_build', 'workspaces'].includes(name)
          )
            visit(name)
        } else if (['.mjs', '.js', '.cjs', '.jsx'].includes(posix.extname(name).toLowerCase()))
          scripts.set(name, readFileSync(join(root, name), 'utf8'))
      }
    }
    visit('.')
    return scripts
  }

  /**
   * @need implementation: impl-npm-publish
   */
  public bundledSdk(file: string, source: ts.SourceFile): boolean {
    const prefix: string = '.maker/sdk/src/sdk/'
    if (!file.startsWith(prefix)) return false
    const name: string = file.slice(prefix.length)
    if (!name.startsWith('facts/') && !['MakerApiFacts.ts', 'maker-facts.ts'].includes(name))
      return false
    const original: URL = new URL('../sdk/' + name, import.meta.url)
    return (
      existsSync(original) &&
      readFileSync(original, 'utf8').replaceAll('\r\n', '\n') === source.text
    )
  }

  public read(root: string): Project {
    if (this.author.isSome() && existsSync(join(root, '.maker/types'))) {
      const game: Project = this.author.value(root)
      const node: Project = this.load(root, 'tsconfig.node.json', game.virtualSources)
      return { ...game, errors: [...game.errors, ...node.errors], node: node.program }
    }
    return this.load(root, 'tsconfig.json')
  }
  /**
   * @need implementation: impl-author-projection
   */
  private load(
    root: string,
    name: string,
    virtualSources: ReadonlyMap<string, ts.SourceFile> = new Map(),
  ): Project {
    const errors: ts.Diagnostic[] = []
    const config: Option<ts.ParsedCommandLine> = Option.fromUndefined(
      ts.getParsedCommandLineOfConfigFile(
        join(root, name),
        {},
        {
          ...this.system,
          onUnRecoverableConfigFileDiagnostic: (error: ts.Diagnostic): void => {
            errors.push(error)
          },
        },
      ),
    )
    if (config.isNone())
      return {
        virtualSources,
        node: Option.None(),
        errors,
        program: Option.None(),
        projection: [],
        entries: [],
      }
    const disk: ts.CompilerHost = ts.createCompilerHost(config.value.options)
    const host: ts.CompilerHost = {
      ...disk,
      fileExists: (file: string): boolean =>
        virtualSources.has(resolve(file)) || disk.fileExists(file),
      readFile: (file: string): ReturnType<ts.CompilerHost['readFile']> => {
        const source: Option<ts.SourceFile> = Option.fromUndefined(
          virtualSources.get(resolve(file)),
        )
        return source.isSome() ? source.value.text : disk.readFile(file)
      },
      getSourceFile: (
        ...args: Parameters<ts.CompilerHost['getSourceFile']>
      ): ReturnType<ts.CompilerHost['getSourceFile']> => {
        const source: Option<ts.SourceFile> = Option.fromUndefined(
          virtualSources.get(resolve(args[0])),
        )
        return source.isSome() ? source.value : disk.getSourceFile(...args)
      },
    }
    const files: Set<string> = new Set(
      config.value.fileNames.map((file: string): string => resolve(file)),
    )
    for (const file of virtualSources.keys()) files.add(file)
    const program: ts.Program = ts.createProgram(Array.from(files), config.value.options, host)
    return {
      virtualSources,
      node: Option.None(),
      program: Option.Some(program),
      errors: [...config.value.errors, ...ts.getPreEmitDiagnostics(program)],
      projection: [],
      entries: [],
    }
  }
}
