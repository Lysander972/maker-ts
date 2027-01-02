import { Option } from 'static-oop-for-aot'
import { ESLint, type Linter } from 'eslint'
import { dirname, join, relative } from 'node:path'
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
  private readonly eslint: Promise<Option<ESLint>>
  private readonly root: string
  private readonly results: Diagnostics
  private readonly packages: readonly SourcePackage[]
  private readonly stages: CheckStages

  public constructor(
    root: string,
    packages: readonly SourcePackage[],
    results: Diagnostics,
    stages: CheckStages,
    program: ts.Program,
  ) {
    this.results = results
    this.packages = packages
    this.stages = stages
    this.root = root
    this.eslint = stages.eslint
      ? StyleInspection.projectEslint(root, program)
      : Promise.resolve(Option.None())
  }

  private static async projectEslint(root: string, program: ts.Program): Promise<Option<ESLint>> {
    const config: Option<string> = Option.fromUndefined(
      await new ESLint({ cwd: root }).findConfigFile(),
    )
    if (config.isNone() || relative(root, dirname(config.value)) !== '') return Option.None()
    return Option.Some(
      new ESLint({
        overrideConfigFile: config.value,
        cwd: root,
        overrideConfig: {
          files: ['**/*.{ts,tsx,mts,cts}'],
          languageOptions: { parserOptions: { programs: [program] } },
        },
      }),
    )
  }

  private static isImplementation(file: string): boolean {
    return (
      !StyleInspection.isTest(file) &&
      !file.startsWith('eslint.config.') &&
      !file.startsWith('templates/game/')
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

  /**
   * @fallback 解析器等非规则诊断没有规则编号，使用 eslint 标明来源。
   */
  private async lint(file: string, text: string): Promise<void> {
    const eslint: Option<ESLint> = await this.eslint
    if (eslint.isSome()) {
      const reports: Option<ESLint.LintResult[]> = await this.lintSource(
        eslint.value,
        join(this.root, file),
        text,
        file,
      )
      if (reports.isNone()) return
      const messages: Linter.LintMessage[] = reports.value.flatMap(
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

  /**
   * @fallback 原因链中的异常没有堆栈时，保留异常名称和消息。
   */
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
    const separator: number = suffix.indexOf(':')
    const body: string = suffix.slice(split + 2)
    this.results.findings.push({
      severity: 2,
      file,
      line: Number(suffix.slice(0, separator)),
      column: Number(suffix.slice(separator + 1, split)),
      rule: body.slice(0, 5),
      message: body.slice(6),
    })
  }
}
