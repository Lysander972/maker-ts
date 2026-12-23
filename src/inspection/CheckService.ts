import { Option } from 'effect'
import ts from 'typescript'
import { ArchitectureRules } from './ArchitectureRules.ts'
import { Diagnostics, type Diagnostic } from './Diagnostic.ts'
import { StyleInspection } from './StyleInspection.ts'
import { FieldPresence } from './rules/FieldPresence.ts'
import { TextOverflow } from './rules/TextOverflow.ts'
import type { SourcePackage } from './rules/StructuralRules.ts'

export interface CheckResult {
  readonly files: number
  readonly diagnostics: readonly Diagnostic[]
}

export interface Project {
  readonly node: Option.Option<ts.Program>
  readonly program: Option.Option<ts.Program>
  readonly errors: readonly ts.Diagnostic[]
  readonly projection: readonly Diagnostic[]
}

export interface ProjectReader {
  read(root: string): Project
  packages(root: string, files: readonly string[]): readonly SourcePackage[]
  scripts(root: string): ReadonlyMap<string, string>
}

export interface CloneInspection {
  scan(root: string, files: readonly string[]): readonly Diagnostic[]
}

/**
 * @need implementation: impl-governance-checker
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
    gameEntry: Option.Option<string> = Option.none(),
  ): Promise<CheckResult> {
    const results: Diagnostics = new Diagnostics(root)
    const { program, errors, projection, node }: Project = this.projects.read(root)
    results.findings.push(...projection)
    let files: number = 0
    for (const error of errors) results.compiler(error)
    if (Option.isSome(program)) {
      files = await this.inspect(root, program.value, results, gameEntry)
    }
    if (Option.isSome(node)) {
      const entries: readonly string[] = node.value
        .getRootFileNames()
        .filter((file: string): boolean => !file.endsWith('.d.ts'))
      const style: StyleInspection = new StyleInspection(
        root,
        node.value,
        entries.map((file: string): string => results.path(file)),
        [],
        results,
        false,
      )
      for (const file of entries)
        await style.inspect(
          Option.getOrThrow(Option.fromUndefinedOr(node.value.getSourceFile(file))),
        )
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
    results: Diagnostics,
    gameEntry: Option.Option<string>,
  ): Promise<number> {
    const architecture: ArchitectureRules = new ArchitectureRules(results)
    const checker: ts.TypeChecker = program.getTypeChecker()
    const sources: ts.SourceFile[] = []
    for (const source of program.getSourceFiles()) {
      if (source.isDeclarationFile || source.fileName.endsWith('.json')) continue
      architecture.collect(source, checker)
      if (!program.isSourceFileFromExternalLibrary(source)) sources.push(source)
    }
    const files: string[] = sources.map((source: ts.SourceFile): string =>
      results.path(source.fileName),
    )
    if (Option.isSome(gameEntry) && !files.includes(gameEntry.value)) {
      results.findings.push({
        file: gameEntry.value,
        line: 1,
        column: 1,
        rule: 'MK004',
        message: '游戏入口不在当前 TS 工程中，请检查入口路径和 tsconfig.json。',
      })
    }
    architecture.check(gameEntry)
    /**
     * @need implementation: impl-text-overflow-lint
     */
    for (const source of sources) {
      for (const finding of TextOverflow.check(source))
        results.report(finding.site, finding.rule, finding.message)
    }
    /**
     * @need implementation: impl-field-presence
     */
    for (const field of FieldPresence.check(program, sources)) {
      const source: ts.SourceFile = field.getSourceFile()
      const { line, character }: ts.LineAndCharacter = source.getLineAndCharacterOfPosition(
        field.getStart(source),
      )
      results.findings.push({
        file: results.path(source.fileName),
        line: line + 1,
        column: character + 1,
        rule: 'MK057',
        message: '所有赋值都能证明非空时，删除字段或变量上的冗余 Option 包装。',
      })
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
    const style: StyleInspection = new StyleInspection(
      root,
      program,
      [...files, ...scripts.keys()],
      this.projects.packages(root, files),
      results,
      Option.isSome(gameEntry),
    )
    for (const source of sources) await style.inspect(source)
    style.checkVocabulary()
    for (const [file, text] of scripts) await style.inspectScript(file, text)
    results.findings.push(...this.clones.scan(root, [...files, ...scripts.keys()]))
    return files.length + scripts.size
  }
}
