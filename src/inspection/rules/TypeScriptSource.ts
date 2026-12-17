import ts from 'typescript'
import { Option } from 'effect'
export enum StaticExemptionTag {
  Format = 'format-exempt',
  Passthrough = 'passthrough-exempt',
  ExternalInput = 'external-input-exempt',
  ModulePath = 'module-path-exempt',
  Fallback = 'fallback',
  ServiceFactory = 'ioc-factory',
}
export class TypeScriptSource {
  private constructor() {}

  public static parse(text: string, relativePath: string): ts.SourceFile {
    return ts.createSourceFile(relativePath, text, ts.ScriptTarget.Latest, true)
  }

  public static namedImports(statement: ts.ImportDeclaration): readonly ts.ImportSpecifier[] {
    const bindings: Option.Option<ts.NamedImportBindings> = Option.fromUndefinedOr(
      statement.importClause?.namedBindings,
    )
    return Option.isSome(bindings) && ts.isNamedImports(bindings.value)
      ? bindings.value.elements
      : []
  }

  /**
   * @fallback import 或 export 未声明别名时，原始名字与声明名字相同。
   */
  public static importedName(binding: ts.ImportOrExportSpecifier): string {
    return (binding.propertyName ?? binding.name).text
  }

  public static localImportNames(
    source: ts.SourceFile,
    moduleName: string,
    exportedNames: readonly string[],
  ): ReadonlySet<string> {
    const names: Set<string> = new Set()
    for (const statement of source.statements) {
      if (
        !ts.isImportDeclaration(statement) ||
        !ts.isStringLiteral(statement.moduleSpecifier) ||
        statement.moduleSpecifier.text !== moduleName
      )
        continue
      for (const specifier of TypeScriptSource.namedImports(statement)) {
        if (exportedNames.includes(TypeScriptSource.importedName(specifier)))
          names.add(specifier.name.text)
      }
    }
    return names
  }
}
