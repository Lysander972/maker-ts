import { resolve } from 'node:path'
import assert from 'node:assert/strict'
import type { Linter } from 'eslint'
import { Option } from '@bloodyowl/boxed'
import ts from 'typescript'
import { RuntimeImports } from './RuntimeImports.ts'
import { Diagnostics, type Diagnostic } from './Diagnostic.ts'
import { StyleInspection } from './StyleInspection.ts'
import { TextOverflow } from './rules/TextOverflow.ts'
import type { SourcePackage } from './rules/StructuralRules.ts'

export interface CheckResult {
  readonly files: number
  readonly diagnostics: readonly Diagnostic[]
}

export interface CheckStages {
  readonly eslint: boolean
  readonly prettier: boolean
}

const defaultStages: CheckStages = { eslint: true, prettier: true }

export interface Project {
  readonly virtualSources: ReadonlyMap<string, ts.SourceFile>
  readonly entries: readonly string[]
  readonly node: Option<ts.Program>
  readonly program: Option<ts.Program>
  readonly errors: readonly ts.Diagnostic[]
  readonly projection: readonly Diagnostic[]
}

export interface ProjectPackages {
  readonly packages: readonly SourcePackage[]
  readonly gameRules: readonly Linter.Config[]
}

export interface ProjectReader {
  bundledSdk(file: string, source: ts.SourceFile): boolean
  read(root: string): Project
  packages(root: string, files: readonly string[]): Promise<ProjectPackages>
  scripts(root: string): ReadonlyMap<string, string>
}

export interface CloneInspection {
  scan(root: string, files: readonly string[]): readonly Diagnostic[]
}

/**
 * @need implementation: impl-governance-checker
 * @need implementation: impl-check-stages
 */
export class CheckService {
  private readonly projects: ProjectReader
  private readonly clones: CloneInspection

  public constructor(projects: ProjectReader, clones: CloneInspection) {
    this.projects = projects
    this.clones = clones
  }

  public async check(
    root: string,
    gameEntry: Option<string> = Option.None(),
    stages: CheckStages = defaultStages,
    chunkSize: number = 16,
  ): Promise<CheckResult> {
    const results: Diagnostics = new Diagnostics(root)
    const { program, errors, projection, node, entries, virtualSources }: Project =
      this.projects.read(root)
    results.findings.push(...projection)
    let files: number = 0
    for (const error of errors) results.compiler(error)
    if (program.isSome()) {
      files = await this.inspect(
        root,
        program.value,
        virtualSources,
        results,
        gameEntry.isSome() ? [gameEntry.value] : entries,
        stages,
        chunkSize,
      )
    }
    if (node.isSome()) {
      const entries: readonly string[] = node.value
        .getRootFileNames()
        .filter(
          (file: string): boolean => !file.endsWith('.d.ts') && !virtualSources.has(resolve(file)),
        )
      const style: StyleInspection = new StyleInspection(
        root,
        node.value,
        entries.map((file: string): string => results.path(file)),
        [],
        results,
        [],
        stages,
      )
      for (let start = 0; start < entries.length; start += chunkSize) {
        const chunk: readonly string[] = entries.slice(start, start + chunkSize)
        await Promise.all(
          chunk.map((file: string): Promise<void> => {
            const sourceOption: Option<ts.SourceFile> = Option.fromUndefined(
              node.value.getSourceFile(file),
            )
            assert.ok(sourceOption.isSome())
            const source: ts.SourceFile = sourceOption.value
            return this.projects.bundledSdk(results.path(file), source)
              ? Promise.resolve()
              : style.inspect(source)
          }),
        )
      }
      files += entries.length
    }
    results.findings.sort((a: Diagnostic, b: Diagnostic): number => {
      if (a.file !== b.file) return a.file.localeCompare(b.file)
      if (a.line !== b.line) return a.line - b.line
      if (a.column !== b.column) return a.column - b.column
      return a.rule.localeCompare(b.rule)
    })
    return { files, diagnostics: results.findings }
  }

  private async inspect(
    root: string,
    program: ts.Program,
    virtualSources: ReadonlyMap<string, ts.SourceFile>,
    results: Diagnostics,
    entries: readonly string[],
    stages: CheckStages,
    chunkSize: number,
  ): Promise<number> {
    const imports: RuntimeImports = new RuntimeImports(results)
    const checker: ts.TypeChecker = program.getTypeChecker()
    const sources: ts.SourceFile[] = []
    for (const source of program.getSourceFiles()) {
      if (
        source.isDeclarationFile ||
        source.fileName.endsWith('.json') ||
        virtualSources.has(resolve(source.fileName))
      )
        continue
      imports.collect(source, checker)
      if (!program.isSourceFileFromExternalLibrary(source)) sources.push(source)
    }
    const files: string[] = sources.map((source: ts.SourceFile): string =>
      results.path(source.fileName),
    )
    for (const entry of entries)
      if (!files.includes(entry)) {
        results.findings.push({
          file: entry,
          line: 1,
          column: 1,
          rule: 'MK004',
          message: '游戏入口不在当前 TS 工程中，请检查入口路径和 tsconfig.json。',
        })
      }
    imports.check()
    /**
     * @need implementation: impl-text-overflow-lint
     */
    for (const source of sources) {
      for (const finding of TextOverflow.check(source))
        results.report(finding.site, finding.rule, finding.message)
    }
    /**
     * @need implementation: impl-fallback
     */
    const scripts: Map<string, string> = new Map(this.projects.scripts(root))
    for (const file of scripts.keys())
      results.findings.push({
        file,
        line: 1,
        column: 1,
        rule: 'MK058',
        message: '实现、测试与工程脚本必须使用 TypeScript，禁止以 JavaScript 绕过类型检查。',
      })
    for (const file of files) scripts.delete(file)
    const { packages, gameRules }: ProjectPackages = await this.projects.packages(root, files)
    const style: StyleInspection = new StyleInspection(
      root,
      program,
      [...files, ...scripts.keys()],
      packages,
      results,
      gameRules,
      stages,
    )
    for (let start = 0; start < sources.length; start += chunkSize) {
      const chunk: readonly ts.SourceFile[] = sources.slice(start, start + chunkSize)
      await Promise.all(chunk.map((source: ts.SourceFile): Promise<void> => style.inspect(source)))
    }
    style.checkVocabulary()
    const scriptEntries: readonly [string, string][] = [...scripts]
    for (let start = 0; start < scriptEntries.length; start += chunkSize) {
      const chunk: readonly [string, string][] = scriptEntries.slice(start, start + chunkSize)
      await Promise.all(
        chunk.map(([file, text]: readonly [string, string]): Promise<void> =>
          style.inspectScript(file, text),
        ),
      )
    }
    results.findings.push(...this.clones.scan(root, [...files, ...scripts.keys()]))
    return files.length + scripts.size
  }
}
