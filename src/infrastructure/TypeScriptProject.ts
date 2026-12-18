import { globSync, readFileSync, existsSync } from 'node:fs'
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
    for (const file of globSync(
      [
        '*.{js,mjs,cjs}',
        '{src,bin,test,.githooks}/**/*.{js,mjs,cjs}',
        '.maker/**/*.mjs',
        'templates/game/**/*.mjs',
        'templates/game/.maker/**/*.mjs',
        'templates/game/.githooks/*.mjs',
      ],
      {
        cwd: root,
        exclude: ['**/node_modules/**'],
      },
    )) {
      scripts.set(file.replaceAll('\\', '/'), readFileSync(join(root, file), 'utf8'))
    }
    return scripts
  }

  public read(root: string): Project {
    if (Option.isSome(this.author)) return this.author.value(root)
    const errors: ts.Diagnostic[] = []
    const config: Option.Option<ts.ParsedCommandLine> = Option.fromUndefinedOr(
      ts.getParsedCommandLineOfConfigFile(
        join(root, 'tsconfig.json'),
        {},
        {
          ...this.system,
          onUnRecoverableConfigFileDiagnostic: (error: ts.Diagnostic): void => {
            errors.push(error)
          },
        },
      ),
    )
    if (Option.isNone(config)) return { errors, program: Option.none(), projection: [] }
    const program: ts.Program = ts.createProgram(config.value.fileNames, config.value.options)
    return {
      program: Option.some(program),
      errors: [...config.value.errors, ...ts.getPreEmitDiagnostics(program)],
      projection: [],
    }
  }
}
