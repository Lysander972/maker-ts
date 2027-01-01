import { Option } from 'static-oop-for-aot'
import { ESLint, type Linter } from 'eslint'
import { dirname, isAbsolute, join, relative, sep } from 'node:path'
import { format, resolveConfig, getFileInfo, type Options, type FileInfoResult } from 'prettier'
import ts from 'typescript'
import { ModuleImportRules, StructuralRules, type SourcePackage } from './rules/StructuralRules.ts'
import type { Diagnostics } from './Diagnostic.ts'

export interface CheckStages {
  readonly eslint: boolean
  readonly prettier: boolean
}

/**
 * @need implementation: impl-governance-checker
 * @need implementation: impl-check-stages
 * @need implementation: impl-official-configuration
 * @need implementation: impl-cli-error-stack
 */
export class StyleInspection {
  private readonly eslint: Option<Promise<ESLint>>
  private readonly root: string
  private readonly results: Diagnostics
  private readonly packages: readonly SourcePackage[]
  private readonly stages: CheckStages

  public constructor(
    root: string,
    packages: readonly SourcePackage[],
    results: Diagnostics,
    stages: CheckStages,
  ) {
    this.results = results
    this.packages = packages
    this.stages = stages
    this.root = root
    this.eslint = stages.eslint ? Option.Some(StyleInspection.projectEslint(root)) : Option.None()
  }

  private static async projectEslint(root: string): Promise<ESLint> {
    const eslint: ESLint = new ESLint({ cwd: root })
    const config: Option<string> = Option.fromUndefined(await eslint.findConfigFile())
    if (config.isSome() && relative(root, dirname(config.value)) === '')
      return new ESLint({ cwd: root, overrideConfigFile: config.value })
    return eslint
  }

  private static isImplementation(file: string): boolean {
    return (
      !StyleInspection.isTest(file) &&
      !['.githooks/', 'eslint.config.', '.maker/'].some((prefix: string): boolean =>
        file.startsWith(prefix),
      ) &&
      (!file.startsWith('templates/game/') || file.startsWith('templates/game/.maker/'))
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

  public async inspect(source: ts.SourceFile, checker: ts.TypeChecker): Promise<void> {
    const file: string = this.results.path(source.fileName)
    const implementation: boolean = StyleInspection.isImplementation(file)
    const syntax: ts.SourceFile = ts.createSourceFile(
      file,
      source.text,
      ts.ScriptTarget.Latest,
      true,
    )
    const issues: string[] = [
      ...StructuralRules.check(source, checker, file, implementation),
      ...(!implementation && !StyleInspection.isTest(file)
        ? StructuralRules.regexViolations(syntax)
        : []),
    ]
    if (implementation) {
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
    if (this.eslint.isSome()) {
      const eslint: ESLint = await this.eslint.value
      const path: string = join(this.root, file)
      const config: Option<string> = Option.fromUndefined(await eslint.findConfigFile(path))
      const configPath: string = config.mapOr('', (name: string): string =>
        relative(this.root, name),
      )
      let reports: ESLint.LintResult[] = []
      if (configPath !== '' && !configPath.startsWith('..' + sep) && !isAbsolute(configPath)) {
        const linted: Option<ESLint.LintResult[]> = await this.lintSource(eslint, path, text, file)
        if (linted.isNone()) return
        reports = linted.get()
      }
      const messages: Linter.LintMessage[] = reports.flatMap(
        (report: ESLint.LintResult): Linter.LintMessage[] => report.messages,
      )
      for (const item of messages) {
        const rule: string = Option.fromNullable(item.ruleId).getOr('eslint')
        this.results.findings.push({
          file,
          line: item.line,
          column: item.column,
          rule,
          message: item.message,
          severity: item.severity,
        })
      }
      if (
        messages.some((item: Linter.LintMessage): boolean =>
          Option.fromUndefined(item.fatal).isSome(),
        )
      )
        return
    }
    if (!this.stages.prettier) return
    const path: string = join(this.root, file)
    const options: Option<Options> = Option.fromNullable(await resolveConfig(path))
    if (options.isNone()) return
    const info: FileInfoResult = await getFileInfo(path, {
      ignorePath: join(this.root, '.prettierignore'),
    })
    if (info.ignored) return
    const formatted: string = await format(text, { ...options.value, filepath: path })
    if (formatted !== text) {
      const expected: string[] = formatted.split('\n')
      const line: number = text
        .split('\n')
        .findIndex(
          (value: string, index: number): boolean =>
            !Option.fromUndefined(expected[index]).mapOr(
              false,
              (line: string): boolean => line === value,
            ),
        )
      this.results.findings.push({
        severity: 2,
        file,
        line: line + 1,
        column: 1,
        rule: 'prettier',
        message: '使用项目的 Prettier 配置格式化文件。',
      })
    }
  }

  private async lintSource(
    eslint: ESLint,
    path: string,
    text: string,
    file: string,
  ): Promise<Option<ESLint.LintResult[]>> {
    try {
      return Option.Some(await eslint.lintText(text, { filePath: path, warnIgnored: false }))
    } catch (error: unknown) {
      if (error instanceof Error) {
        this.results.findings.push({
          file,
          line: 1,
          column: 1,
          rule: 'eslint',
          message: StyleInspection.errorText(error),
          severity: 2,
        })
        return Option.None()
      } else {
        throw error
      }
    }
  }

  private static errorText(value: Error): string {
    const chunks: string[] = []
    const seen: Set<Error> = new Set()
    let current: Error = value
    while (!seen.has(current)) {
      seen.add(current)
      chunks.push(Option.fromUndefined(current.stack).getOr(current.name + ': ' + current.message))
      if (!(current.cause instanceof Error)) break
      current = current.cause
    }
    return chunks.join('\n')
  }

  private reportIssue(file: string, issue: string): void {
    const suffix: string = issue.slice(file.length + 1)
    const split: number = suffix.indexOf(': ')
    const coordinates: number[] = suffix.slice(0, split).split(':').map(Number)
    const body: string = suffix.slice(split + 2)
    this.results.findings.push({
      severity: 2,
      file,
      line: Option.fromUndefined(coordinates[0]).getOr(NaN),
      column: Option.fromUndefined(coordinates[1]).getOr(NaN),
      rule: body.slice(0, 5),
      message: body.slice(6),
    })
  }
}
