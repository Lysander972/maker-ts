import { Linter } from 'eslint'
import { join } from 'node:path'
import { format } from 'prettier'
import ts from 'typescript'
import { CodebaseConfiguration } from './rules/CodebaseConfiguration.ts'
import { DuplicateKnowledge } from './rules/DuplicateKnowledge.ts'
import { ModuleImportRules, StructuralRules, type SourcePackage } from './rules/StructuralRules.ts'
import type { Diagnostics } from './Diagnostic.ts'

/**
 * @need implementation: impl-governance-checker
 * @need implementation: impl-check-stages
 */
export class StyleInspection {
  private readonly lintFile: (file: string, text: string) => Linter.LintMessage[]
  private readonly results: Diagnostics
  private readonly packages: readonly SourcePackage[]
  private readonly texts: Map<string, string> = new Map()
  private readonly stages: Readonly<{ eslint: boolean; prettier: boolean }>

  public constructor(
    root: string,
    program: ts.Program,
    files: readonly string[],
    packages: readonly SourcePackage[],
    results: Diagnostics,
    gameRules: readonly Linter.Config[],
    stages: Readonly<{ eslint: boolean; prettier: boolean }>,
  ) {
    this.results = results
    this.packages = packages
    this.stages = stages
    if (stages.eslint) {
      const linter: Linter = new Linter({ cwd: root })
      const typedFiles: readonly string[] = files.filter(StyleInspection.isTypeScript)
      const config: Linter.Config[] = CodebaseConfiguration.create(
        typedFiles.filter((file: string): boolean => StyleInspection.isImplementation(file)),
        files.filter(StyleInspection.isTest),
        { tsconfigRootDir: root, programs: [program] },
        gameRules,
      )
      this.lintFile = (file: string, text: string): Linter.LintMessage[] =>
        linter.verify(text, config, { filename: join(root, file) })
    } else this.lintFile = (): Linter.LintMessage[] => []
  }

  private static isTypeScript(this: void, file: string): boolean {
    return ['.ts', '.tsx', '.mts', '.cts'].some((suffix: string): boolean => file.endsWith(suffix))
  }

  private static isImplementation(file: string): boolean {
    return (
      !StyleInspection.isTest(file) &&
      !['bin/', '.githooks/', '.maker/', 'templates/game/'].some((prefix: string): boolean =>
        file.startsWith(prefix),
      )
    )
  }
  private static isTest(this: void, file: string): boolean {
    return (
      file.startsWith('test/') ||
      file.includes('/test/') ||
      file.startsWith('tests/') ||
      file.includes('.test.') ||
      file.includes('.spec.')
    )
  }

  public async inspect(source: ts.SourceFile): Promise<void> {
    const file: string = this.results.path(source.fileName)
    const implementation: boolean = StyleInspection.isImplementation(file)
    const syntax: ts.SourceFile = ts.createSourceFile(
      file,
      source.text,
      ts.ScriptTarget.Latest,
      true,
    )
    const issues: string[] = [
      ...StructuralRules.check(syntax, implementation),
      ...(!implementation && !StyleInspection.isTest(file)
        ? StructuralRules.regexViolations(syntax)
        : []),
    ]
    if (implementation) {
      this.texts.set(file, source.text)
      issues.push(...ModuleImportRules.checkImports(syntax, this.packages))
    }
    for (const issue of issues) {
      this.reportIssue(file, issue)
    }
    await this.lint(file, source.text)
  }

  /**
   * @need implementation: impl-fallback
   */
  public async inspectScript(file: string, text: string): Promise<void> {
    const syntax: ts.SourceFile = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true)
    if (!StyleInspection.isTest(file)) {
      for (const issue of StructuralRules.regexViolations(syntax)) this.reportIssue(file, issue)
    }
    await this.lint(file, text)
  }

  private async lint(file: string, text: string): Promise<void> {
    if (this.stages.eslint) {
      const messages: Linter.LintMessage[] = this.lintFile(file, text)
      for (const item of messages) {
        const rule: string = item.ruleId === null ? 'eslint' : item.ruleId
        this.results.findings.push({
          file,
          line: item.line,
          column: item.column,
          rule,
          message: item.message,
        })
      }
      if (messages.some((item: Linter.LintMessage): boolean => item.fatal === true)) return
    }
    if (!this.stages.prettier) return
    const formatted: string = await format(text, {
      filepath: file,
      tabWidth: 2,
      singleQuote: true,
      semi: false,
      endOfLine: 'lf',
      printWidth: 100,
    })
    if (formatted !== text) {
      const expected: string[] = formatted.split('\n')
      const line: number = text
        .split('\n')
        .findIndex((value: string, index: number): boolean => value !== expected[index])
      this.results.findings.push({
        file,
        line: line + 1,
        column: 1,
        rule: 'prettier',
        message: '使用项目的 Prettier 配置格式化文件。',
      })
    }
  }

  private reportIssue(file: string, issue: string): void {
    const suffix: string = issue.slice(file.length + 1)
    const split: number = suffix.indexOf(': ')
    const coordinates: number[] = suffix.slice(0, split).split(':').map(Number)
    const body: string = suffix.slice(split + 2)
    this.results.findings.push({
      file,
      line: Number(coordinates[0]),
      column: Number(coordinates[1]),
      rule: body.slice(0, 5),
      message: body.slice(6),
    })
  }

  public checkVocabulary(): void {
    for (const issue of DuplicateKnowledge.scan(this.texts.entries()).values()) {
      const [file, line]: string[] = issue.split(':')
      this.results.findings.push({
        file: String(file),
        line: Number(line),
        column: 1,
        rule: 'duplicate-knowledge',
        message: issue.slice(issue.indexOf(': ') + 2),
      })
    }
  }
}
