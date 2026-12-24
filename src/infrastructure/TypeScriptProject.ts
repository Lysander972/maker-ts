import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { posix } from 'node:path'
import { Record as EffectRecord } from 'effect'
import { z } from 'zod'
import type { SourcePackage } from '../inspection/rules/StructuralRules.ts'
import { Option } from 'effect'
import { join } from 'node:path'
import ts from 'typescript'
import type { Project, ProjectReader } from '../inspection/CheckService.ts'

interface Manifest {
  readonly name: string
  readonly dependencies: Readonly<Record<string, string>>
}

export class TypeScriptProject implements ProjectReader {
  public constructor(
    private readonly author: Option.Option<(root: string) => Project> = Option.none(),
  ) {}
  private readonly system: ts.System = ts.sys

  private static readonly manifest: z.ZodType<Manifest> = z.object({
    name: z.string(),
    dependencies: z.record(z.string(), z.string()).default({}),
  })

  public packages(root: string, files: readonly string[]): readonly SourcePackage[] {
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
        dependencies: EffectRecord.keys(manifest.dependencies),
      })
    }
    return packages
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
              entry.name === 'build-artifacts' && existsSync(join(root, directory, 'tsconfig.json'))
            ) &&
            !['.git', 'requirements/.venv', '_build', 'workspaces', 'build-artifacts'].includes(
              name,
            )
          )
            visit(name)
        } else if (['.mjs', '.js', '.cjs', '.jsx'].includes(posix.extname(name).toLowerCase()))
          scripts.set(name, readFileSync(join(root, name), 'utf8'))
      }
    }
    visit('.')
    return scripts
  }

  public read(root: string): Project {
    if (Option.isSome(this.author) && existsSync(join(root, '.maker/types'))) {
      const game: Project = this.author.value(root)
      const node: Project = this.load(root, 'tsconfig.node.json')
      return { ...game, errors: [...game.errors, ...node.errors], node: node.program }
    }
    return this.load(root, 'tsconfig.json')
  }
  private load(root: string, name: string): Project {
    const errors: ts.Diagnostic[] = []
    const config: Option.Option<ts.ParsedCommandLine> = Option.fromUndefinedOr(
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
    if (Option.isNone(config))
      return { node: Option.none(), errors, program: Option.none(), projection: [], entries: [] }
    const program: ts.Program = ts.createProgram(config.value.fileNames, config.value.options)
    return {
      node: Option.none(),
      program: Option.some(program),
      errors: [...config.value.errors, ...ts.getPreEmitDiagnostics(program)],
      projection: [],
      entries: [],
    }
  }
}
