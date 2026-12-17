import { Option } from 'effect'
import { isBuiltin } from 'node:module'
import ts from 'typescript'
import { ArchitectureReachability } from './ArchitectureReachability.ts'
import type { Diagnostics } from './Diagnostic.ts'

interface ImportEdge {
  readonly source: string
  readonly target: string
  readonly site: ts.StringLiteralLike
}

// @need implementation: impl-governance-checker
export class ArchitectureRules {
  private readonly graph: ArchitectureReachability = new ArchitectureReachability()
  private readonly imports: ImportEdge[] = []
  private readonly results: Diagnostics

  public constructor(results: Diagnostics) {
    this.results = results
  }

  public collect(source: ts.SourceFile, checker: ts.TypeChecker): void {
    const file: string = this.results.path(source.fileName)
    const visit: (node: ts.Node) => void = (node: ts.Node): void => {
      const specifier: Option.Option<ts.Expression> = ArchitectureRules.runtimeModule(node)
      if (Option.isSome(specifier) && ts.isStringLiteralLike(specifier.value)) {
        const site: ts.StringLiteralLike = specifier.value
        const declaration: Option.Option<ts.Declaration> = Option.fromUndefinedOr(
          checker.getSymbolAtLocation(site)?.declarations?.[0],
        )
        if (isBuiltin(site.text)) this.connect(file, site.text, site)
        else if (Option.isSome(declaration) && !declaration.value.getSourceFile().isDeclarationFile)
          this.connect(file, this.results.path(declaration.value.getSourceFile().fileName), site)
      }
      ts.forEachChild(node, visit)
    }
    visit(source)
  }

  private static runtimeModule(node: ts.Node): Option.Option<ts.Expression> {
    if (ts.isImportDeclaration(node)) {
      const clause: Option.Option<ts.ImportClause> = Option.fromUndefinedOr(node.importClause)
      if (Option.isSome(clause) && ArchitectureRules.typeImport(clause.value)) return Option.none()
      return Option.some(node.moduleSpecifier)
    }
    if (ts.isExportDeclaration(node) && !node.isTypeOnly) {
      const bindings: Option.Option<ts.NamedExportBindings> = Option.fromUndefinedOr(
        node.exportClause,
      )
      if (
        Option.isSome(bindings) &&
        ts.isNamedExports(bindings.value) &&
        bindings.value.elements.length > 0 &&
        bindings.value.elements.every((item: ts.ExportSpecifier): boolean => item.isTypeOnly)
      )
        return Option.none()
      return Option.fromUndefinedOr(node.moduleSpecifier)
    }
    if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword)
      return Option.fromUndefinedOr(node.arguments[0])
    if (
      ts.isImportEqualsDeclaration(node) &&
      !node.isTypeOnly &&
      ts.isExternalModuleReference(node.moduleReference)
    )
      return Option.some(node.moduleReference.expression)
    return Option.none()
  }

  private static typeImport(clause: ts.ImportClause): boolean {
    const bindings: Option.Option<ts.NamedImportBindings> = Option.fromUndefinedOr(
      clause.namedBindings,
    )
    return (
      clause.phaseModifier === ts.SyntaxKind.TypeKeyword ||
      (Option.isNone(Option.fromUndefinedOr(clause.name)) &&
        Option.isSome(bindings) &&
        ts.isNamedImports(bindings.value) &&
        bindings.value.elements.length > 0 &&
        bindings.value.elements.every((item: ts.ImportSpecifier): boolean => item.isTypeOnly))
    )
  }

  private connect(source: string, target: string, site: ts.StringLiteralLike): void {
    this.imports.push({ source, target, site })
    this.graph.connect(source, target)
  }

  public check(gameEntry: Option.Option<string>): void {
    const game: ReadonlyMap<string, string> = Option.isSome(gameEntry)
      ? this.graph.expand(gameEntry.value)
      : new Map<string, string>()
    for (const edge of this.imports) {
      if (isBuiltin(edge.target)) {
        if (game.has(edge.source)) {
          const chain: string[] = [...ArchitectureReachability.path(game, edge.source), edge.target]
          this.results.report(
            edge.site,
            'MK003',
            '游戏运行时依赖 Node 内置模块，移到工具侧。' + chain.join(' → '),
          )
        }
      } else this.checkLayer(edge)
    }
  }

  private static readonly forbidden: ReadonlyMap<string, readonly string[]> = new Map<
    string,
    string[]
  >([
    ['src/inspection/', ['src/bootstrap/', 'src/cli/', 'src/infrastructure/']],
    ['src/cli/', ['src/bootstrap/', 'src/infrastructure/']],
    ['src/infrastructure/', ['src/bootstrap/', 'src/cli/']],
  ])
  private checkLayer({ source, site, target }: ImportEdge): void {
    const fromTarget: ReadonlyMap<string, string> = this.graph.expand(target)
    if (fromTarget.has(source)) {
      const cycle: string[] = [source, ...ArchitectureReachability.path(fromTarget, source)]
      this.results.report(site, 'MK002', '拆分循环依赖。' + cycle.join(' → '))
    }
    for (const [layer, blocked] of ArchitectureRules.forbidden) {
      if (!source.startsWith(layer)) continue
      for (const file of fromTarget.keys()) {
        if (!blocked.some((prefix: string): boolean => file.startsWith(prefix))) continue
        const chain: string[] = [source, ...ArchitectureReachability.path(fromTarget, file)]
        this.results.report(site, 'MK001', '跨层依赖应通过构造器注入。' + chain.join(' → '))
        break
      }
    }
  }
}
