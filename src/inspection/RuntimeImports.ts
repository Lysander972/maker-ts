import { Option } from 'static-oop-for-aot'
import ts from 'typescript'
import { ArchitectureReachability } from '@lilysandros/requirements-trace/ArchitectureReachability'
import type { Diagnostics } from './Diagnostic.ts'

interface ImportEdge {
  readonly source: string
  readonly target: string
  readonly site: ts.StringLiteralLike
}

/**
 * @need implementation: impl-governance-checker
 */
export class RuntimeImports {
  private readonly graph: ArchitectureReachability = new ArchitectureReachability()
  private readonly imports: ImportEdge[] = []
  private readonly results: Diagnostics

  public constructor(results: Diagnostics) {
    this.results = results
  }

  public collect(source: ts.SourceFile, checker: ts.TypeChecker): void {
    const file: string = this.results.path(source.fileName)
    const visit = (node: ts.Node): void => {
      const specifier: Option<ts.Expression> = RuntimeImports.runtimeModule(node)
      if (specifier.isSome() && ts.isStringLiteralLike(specifier.value)) {
        const site: ts.StringLiteralLike = specifier.value
        const declaration: Option<ts.Declaration> = Option.fromUndefined(
          checker.getSymbolAtLocation(site),
        ).flatMap((symbol: ts.Symbol): Option<ts.Declaration> =>
          Option.fromUndefined(symbol.declarations).flatMap(
            (declarations: readonly ts.Declaration[]): Option<ts.Declaration> =>
              Option.fromUndefined(declarations[0]),
          ),
        )
        if (declaration.isSome() && !declaration.value.getSourceFile().isDeclarationFile)
          this.connect(file, this.results.path(declaration.value.getSourceFile().fileName), site)
      }
      ts.forEachChild(node, visit)
    }
    visit(source)
  }

  private static runtimeModule(node: ts.Node): Option<ts.Expression> {
    if (ts.isImportDeclaration(node)) {
      const clause: Option<ts.ImportClause> = Option.fromUndefined(node.importClause)
      if (clause.isSome() && RuntimeImports.typeImport(clause.value)) return Option.None()
      return Option.Some(node.moduleSpecifier)
    }
    if (ts.isExportDeclaration(node) && !node.isTypeOnly) {
      const bindings: Option<ts.NamedExportBindings> = Option.fromUndefined(node.exportClause)
      if (
        bindings.isSome() &&
        ts.isNamedExports(bindings.value) &&
        bindings.value.elements.length > 0 &&
        bindings.value.elements.every((item: ts.ExportSpecifier): boolean => item.isTypeOnly)
      )
        return Option.None()
      return Option.fromUndefined(node.moduleSpecifier)
    }
    if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword)
      return Option.fromUndefined(node.arguments[0])
    if (
      ts.isImportEqualsDeclaration(node) &&
      !node.isTypeOnly &&
      ts.isExternalModuleReference(node.moduleReference)
    )
      return Option.Some(node.moduleReference.expression)
    return Option.None()
  }

  private static typeImport(clause: ts.ImportClause): boolean {
    const bindings: Option<ts.NamedImportBindings> = Option.fromUndefined(clause.namedBindings)
    return (
      Option.fromUndefined(clause.phaseModifier).mapOr(
        false,
        (modifier: ts.ImportPhaseModifierSyntaxKind): boolean =>
          modifier === ts.SyntaxKind.TypeKeyword,
      ) ||
      (Option.fromUndefined(clause.name).isNone() &&
        bindings.isSome() &&
        ts.isNamedImports(bindings.value) &&
        bindings.value.elements.length > 0 &&
        bindings.value.elements.every((item: ts.ImportSpecifier): boolean => item.isTypeOnly))
    )
  }

  private connect(source: string, target: string, site: ts.StringLiteralLike): void {
    this.imports.push({ source, target, site })
    this.graph.connect(source, target)
  }

  public check(): void {
    for (const edge of this.imports) this.checkDependencyCycle(edge)
  }

  private checkDependencyCycle({ source, site, target }: ImportEdge): void {
    const fromTarget: ReadonlyMap<string, string> = this.graph.predecessors([target])
    if (fromTarget.has(source)) {
      const cycle: string[] = [source, ...ArchitectureReachability.path(fromTarget, source)]
      this.results.report(site, 'MK002', '拆分循环依赖。' + cycle.join(' → '))
    }
  }
}
