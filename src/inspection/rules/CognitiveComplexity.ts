import type { Diagnostic } from '../Diagnostic.ts'
import { Option } from 'effect'
import { Linter } from 'eslint'
import sonarjs from 'eslint-plugin-sonarjs'
import tseslint from 'typescript-eslint'
import ts from 'typescript'
import { z } from 'zod'

interface FunctionSite {
  readonly identity: string
  readonly label: string
  readonly start: number
  readonly end: number
}

interface ComplexityFinding {
  readonly site: FunctionSite
  readonly line: number
  readonly column: number
  readonly score: number
}

interface ComplexityReport {
  readonly cost: number
}

class CognitiveComplexityError extends Error {
  private constructor(message: string) {
    super(message)
  }

  /** @throws {CognitiveComplexityError} 创建复杂度诊断异常。 */
  public static create(message: string): CognitiveComplexityError {
    return new CognitiveComplexityError(message)
  }
}

export class CognitiveComplexity {
  private static readonly threshold: number = 15
  private static readonly rule: string = 'sonarjs/cognitive-complexity'
  private static readonly report: z.ZodType<ComplexityReport> = z.object({
    cost: z.number().int().nonnegative(),
  })
  private readonly linter: Linter = new Linter()

  /** @throws {CognitiveComplexityError} SonarJS 诊断无法映射到函数。
   * @fallback 新函数没有历史评分，以复杂度阈值作为上限。 */
  public check(source: ts.SourceFile, baseline: string): readonly Diagnostic[] {
    if (source.text === baseline) return []
    const current: readonly ComplexityFinding[] = this.findings(source)
    if (current.length === 0) return []
    const previous: ts.SourceFile = ts.createSourceFile(
      source.fileName,
      baseline,
      ts.ScriptTarget.Latest,
      true,
    )
    const priorScores: ReadonlyMap<string, number> = new Map(
      this.findings(previous).map((finding: ComplexityFinding): readonly [string, number] => [
        finding.site.identity,
        finding.score,
      ]),
    )
    const violations: Diagnostic[] = []
    for (const { site, line, column, score } of current) {
      const limit: number = Option.getOrElse(
        Option.fromUndefinedOr(priorScores.get(site.identity)),
        (): number => CognitiveComplexity.threshold,
      )
      if (score > limit)
        violations.push({
          file: source.fileName,
          line,
          column,
          rule: CognitiveComplexity.rule,
          message: site.label + ' 认知复杂度 ' + String(score) + '，允许 ' + String(limit) + '。',
        })
    }
    return violations
  }

  /** @throws {CognitiveComplexityError} SonarJS 诊断无法映射到函数。 */
  private findings(source: ts.SourceFile): readonly ComplexityFinding[] {
    const messages: readonly Linter.LintMessage[] = this.linter.verify(
      source.text,
      {
        files: ['**/*.{ts,tsx,mts,cts}'],
        languageOptions: { parser: tseslint.parser },
        plugins: { sonarjs },
        rules: { 'sonarjs/cognitive-complexity': ['error', CognitiveComplexity.threshold] },
        settings: { sonarRuntime: true },
      },
      { filename: source.fileName, allowInlineConfig: false },
    )
    if (messages.length === 0) return []
    const sites: readonly FunctionSite[] = CognitiveComplexity.sites(source)
    return messages.map((message: Linter.LintMessage): ComplexityFinding => {
      if (message.ruleId !== CognitiveComplexity.rule || message.messageId !== 'sonarRuntime')
        throw CognitiveComplexityError.create(source.fileName + ': invalid complexity diagnostic')
      const report: ComplexityReport = CognitiveComplexity.report.parse(JSON.parse(message.message))
      const offset: number = source.getPositionOfLineAndCharacter(
        message.line - 1,
        message.column - 1,
      )
      const site: Option.Option<FunctionSite> = Option.fromUndefinedOr(
        sites.findLast(
          (entry: FunctionSite): boolean => entry.start <= offset && offset < entry.end,
        ),
      )
      if (Option.isNone(site))
        throw CognitiveComplexityError.create(
          source.fileName + ': complexity diagnostic has no function',
        )
      return {
        site: site.value,
        line: message.line,
        column: message.column,
        score: CognitiveComplexity.threshold + report.cost,
      }
    })
  }

  /** @fallback 同名函数首次出现前计数为零，序号从一开始。 */
  private static nextOrdinal(counts: ReadonlyMap<string, number>, key: string): number {
    return Option.getOrElse(Option.fromUndefinedOr(counts.get(key)), (): number => 0) + 1
  }
  private static sites(source: ts.SourceFile): readonly FunctionSite[] {
    const sites: FunctionSite[] = []
    const counts: Map<string, number> = new Map()
    const visit: (node: ts.Node, scope: readonly string[]) => void = (
      node: ts.Node,
      scope: readonly string[],
    ): void => {
      const declaration: Option.Option<ts.SignatureDeclaration> =
        CognitiveComplexity.functionDeclaration(node)
      if (Option.isSome(declaration)) {
        const label: string = CognitiveComplexity.functionName(declaration.value, source)
        const key: string = JSON.stringify([...scope, label])
        const ordinal: number = CognitiveComplexity.nextOrdinal(counts, key)
        counts.set(key, ordinal)
        const nested: readonly string[] = [...scope, label + '#' + String(ordinal)]
        const start: number =
          ts.isFunctionExpression(node) && ts.isPropertyAssignment(node.parent)
            ? node.parent.name.getStart(source)
            : node.getStart(source)
        sites.push({ identity: JSON.stringify(nested), label, start, end: node.end })
        ts.forEachChild(node, (child: ts.Node): void => {
          visit(child, nested)
        })
        return
      }
      const name: Option.Option<ts.DeclarationName> = CognitiveComplexity.declarationName(node)
      const nested: readonly string[] = Option.match(name, {
        onNone: (): readonly string[] => scope,
        onSome: (value: ts.DeclarationName): readonly string[] => [...scope, value.getText(source)],
      })
      ts.forEachChild(node, (child: ts.Node): void => {
        visit(child, nested)
      })
    }
    visit(source, [])
    return sites
  }

  private static functionName(node: ts.SignatureDeclaration, source: ts.SourceFile): string {
    if (ts.isConstructorDeclaration(node)) return 'constructor'
    const name: Option.Option<ts.DeclarationName> = Option.fromUndefinedOr(node.name)
    if (Option.isSome(name)) {
      const isStatic: boolean = (ts.getCombinedModifierFlags(node) & ts.ModifierFlags.Static) !== 0
      const property: string = name.value.getText(source)
      if (ts.isGetAccessorDeclaration(node)) return (isStatic ? 'static get ' : 'get ') + property
      if (ts.isSetAccessorDeclaration(node)) return (isStatic ? 'static set ' : 'set ') + property
      return isStatic ? 'static ' + property : property
    }
    const parent: ts.Node = node.parent
    if (ts.isCallExpression(parent)) {
      const index: number = parent.arguments.findIndex(
        (argument: ts.Expression): boolean => argument === node,
      )
      return parent.expression.getText(source) + ' callback ' + String(index + 1)
    }
    return String(node.kind)
  }

  private static functionDeclaration(node: ts.Node): Option.Option<ts.SignatureDeclaration> {
    if (
      (ts.isFunctionDeclaration(node) ||
        ts.isMethodDeclaration(node) ||
        ts.isConstructorDeclaration(node) ||
        ts.isAccessor(node) ||
        ts.isFunctionExpression(node) ||
        ts.isArrowFunction(node)) &&
      Option.isSome(Option.fromUndefinedOr(node.body))
    )
      return Option.some(node)
    return Option.none()
  }

  private static declarationName(node: ts.Node): Option.Option<ts.DeclarationName> {
    if (ts.isClassLike(node)) return Option.fromUndefinedOr(node.name)
    if (ts.isModuleDeclaration(node)) return Option.some(node.name)
    if (ts.isVariableDeclaration(node))
      return ts.isIdentifier(node.name) ? Option.some(node.name) : Option.none()
    if (ts.isPropertyAssignment(node)) return Option.some(node.name)
    if (ts.isPropertyDeclaration(node)) return Option.fromUndefinedOr(node.name)
    return Option.none()
  }
}
