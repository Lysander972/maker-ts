import { Option } from 'static-oop-for-aot'
import { unionConstituents } from 'ts-api-utils'
import ts from 'typescript'
import type { Rule } from 'eslint'
import { StaticExemptionTag } from './TypeScriptSource.ts'
import { TypeScriptPrograms, type ESLintTypeSource } from './TypeScriptPrograms.ts'

interface ConstructionDiagnostic {
  readonly line: number
  readonly column: number
  readonly message: string
}

export class ServiceConstruction {
  private static readonly factoryTag: string = StaticExemptionTag.ServiceFactory

  private constructor() {}

  public static readonly rule: Rule.RuleModule = {
    meta: { schema: [], messages: { construction: 'MK045 {{message}}' } },
    create(context: Rule.RuleContext): Rule.RuleListener {
      const { program, source }: ESLintTypeSource = TypeScriptPrograms.fromParser(context)
      return {
        Program(): void {
          for (const diagnostic of ServiceConstruction.checkSource(
            source,
            program.getTypeChecker(),
          )) {
            context.report({
              loc: { line: diagnostic.line, column: diagnostic.column },
              messageId: 'construction',
              data: { message: diagnostic.message },
            })
          }
        },
      }
    },
  }

  private static checkSource(
    source: ts.SourceFile,
    checker: ts.TypeChecker,
  ): readonly ConstructionDiagnostic[] {
    const diagnostics: ConstructionDiagnostic[] = []
    const visit = (node: ts.Node): void => {
      if (ts.isNewExpression(node)) {
        const types: readonly ts.Type[] = unionConstituents(checker.getTypeAtLocation(node))
        for (const type of types) {
          const declaration: Option<ts.Declaration> = Option.fromUndefined(
            type.getSymbol(),
          ).flatMap((symbol: ts.Symbol): Option<ts.Declaration> =>
            Option.fromUndefined(symbol.valueDeclaration),
          )
          if (declaration.isNone() || !ts.isClassDeclaration(declaration.value)) continue
          const violation: Option<string> = ServiceConstruction.violation(declaration.value, node)
          if (violation.isSome()) {
            const position: ts.LineAndCharacter = source.getLineAndCharacterOfPosition(
              node.getStart(source),
            )
            diagnostics.push({
              line: position.line + 1,
              column: position.character,
              message: violation.value,
            })
          }
        }
      }
      ts.forEachChild(node, visit)
    }
    visit(source)
    return diagnostics
  }

  /** @fallback 匿名类没有声明名，诊断中使用匿名类标识。 */
  private static violation(
    declaration: ts.ClassDeclaration,
    node: ts.NewExpression,
  ): Option<string> {
    const name: string = Option.fromUndefined(declaration.name).mapOr(
      '<anonymous class>',
      (name: ts.Identifier): string => name.text,
    )
    const factory: Option<ts.JSDocTag> = Option.fromUndefined(
      ts
        .getJSDocTags(declaration)
        .find((tag: ts.JSDocTag): boolean => tag.tagName.text === ServiceConstruction.factoryTag),
    )
    if (factory.isSome()) {
      const owner: Option<string> = Option.fromUndefined(factory.value.comment).flatMap(
        (comment: NonNullable<ts.JSDocTag['comment']>): Option<string> =>
          Option.fromUndefined(ts.getTextOfJSDocComment(comment)),
      )
      if (owner.isSome() && ServiceConstruction.insideFactory(node, owner.value))
        return Option.None()
      return Option.Some(
        name +
          ' may only be constructed in its registered factory ' +
          (owner.isSome() ? owner.value : '<unknown>'),
      )
    }
    const staticOnly: boolean =
      Option.fromUndefined(declaration.heritageClauses).isNone() &&
      declaration.members.some(
        (member: ts.ClassElement): boolean => !ts.isConstructorDeclaration(member),
      ) &&
      declaration.members.every((member: ts.ClassElement): boolean =>
        ts.isConstructorDeclaration(member)
          ? ServiceConstruction.emptyConstructor(member)
          : ts.isClassStaticBlockDeclaration(member) ||
            (ts.getCombinedModifierFlags(member) & ts.ModifierFlags.Static) !== 0,
      )
    return staticOnly
      ? Option.Some(name + ' contains only static members and cannot be instantiated')
      : Option.None()
  }

  private static emptyConstructor(member: ts.ConstructorDeclaration): boolean {
    const body: Option<ts.Block> = Option.fromUndefined(member.body)
    return member.parameters.length === 0 && body.isSome() && body.value.statements.length === 0
  }

  private static insideFactory(node: ts.NewExpression, owner: string): boolean {
    for (let current: ts.Node = node.parent; !ts.isSourceFile(current); current = current.parent) {
      if (!ts.isMethodDeclaration(current) && !ts.isPropertyDeclaration(current)) continue
      const container: ts.Node = current.parent
      return (
        ts.isClassDeclaration(container) &&
        ts.isIdentifier(current.name) &&
        (ts.getCombinedModifierFlags(current) & ts.ModifierFlags.Static) !== 0 &&
        owner.split('.').length === 2 &&
        Option.fromUndefined(container.name).mapOr(false, (name: ts.Identifier): boolean =>
          owner.startsWith(name.text + '.'),
        ) &&
        owner.endsWith('.' + current.name.text)
      )
    }
    return false
  }
}
