import { Dict, Option } from 'static-oop-for-aot'
import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { posix } from 'node:path'
import { z } from 'zod'
import type { SourcePackage } from '../inspection/rules/StructuralRules.ts'
import { join, resolve } from 'node:path'
import ts from 'typescript'
import { AuthorProject, type TypeCheck } from '../compiler/AuthorProject.ts'
import type { Project, ProjectReader, ProjectPackages } from '../inspection/CheckService.ts'
import { MakerPackage } from '../../bin/package-context.ts'

interface Manifest {
  readonly name: string
  readonly dependencies: readonly string[]
}

export class TypeScriptProject implements ProjectReader {
  private readonly author: Option<(root: string) => Project>
  public constructor(author: Option<(root: string) => Project> = Option.None()) {
    this.author = author
  }
  private readonly system: ts.System = ts.sys

  private static readonly manifest: z.ZodType<Manifest> = z.object({
    name: z.string(),
    dependencies: z.record(z.string(), z.string()).default({}).transform(Dict.keys),
  })

  public packages(root: string, files: readonly string[]): Promise<ProjectPackages> {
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
      packages.push({
        rootRelativePath: dir,
        name: manifest.name,
        dependencies: manifest.dependencies,
      })
    }
    return Promise.resolve({ packages })
  }

  public scripts(root: string): ReadonlyMap<string, string> {
    const scripts: Map<string, string> = new Map()
    const visit = (directory: string): void => {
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
        } else if (
          ['.mjs', '.js', '.cjs', '.jsx'].includes(posix.extname(name).toLowerCase()) &&
          // ESLint 的标准 JavaScript 配置也是有效的工程配置。
          !['eslint.config.js', 'eslint.config.mjs', 'eslint.config.cjs'].includes(entry.name)
        )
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
    const original: URL = new URL('src/sdk/' + name, MakerPackage.locate())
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
   * @need implementation: impl-tool-cache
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
    const host: ts.CompilerHost = ts.createIncrementalCompilerHost(config.value.options, {
      ...this.system,
      fileExists: (file: string): boolean =>
        virtualSources.has(resolve(file)) || this.system.fileExists(file),
      readFile: (file: string): ReturnType<ts.System['readFile']> => {
        const source: Option<ts.SourceFile> = Option.fromUndefined(
          virtualSources.get(resolve(file)),
        )
        if (source.isSome()) return source.value.text
        const disk: Option<string> = Option.fromUndefined(this.system.readFile(file))
        if (disk.isSome()) return disk.value
        return undefined
      },
    })
    const files: Set<string> = new Set(
      config.value.fileNames.map((file: string): string => resolve(file)),
    )
    for (const file of virtualSources.keys()) files.add(file)
    const project: TypeCheck = AuthorProject.typeCheck(
      Array.from(files),
      config.value.options,
      host,
    )
    return {
      virtualSources,
      node: Option.None(),
      program: Option.Some(project.program),
      errors: [...config.value.errors, ...project.diagnostics],
      projection: [],
      entries: [],
    }
  }
}
