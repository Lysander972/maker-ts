import { unionConstituents } from 'ts-api-utils'
import { Option } from 'effect'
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
    const visit: (node: ts.Node) => void = (node: ts.Node): void => {
      if (ts.isNewExpression(node)) {
        const types: readonly ts.Type[] = unionConstituents(checker.getTypeAtLocation(node))
        for (const type of types) {
          const declaration: Option.Option<ts.Declaration> = Option.fromUndefinedOr(
            type.getSymbol()?.valueDeclaration,
          )
          if (Option.isNone(declaration) || !ts.isClassDeclaration(declaration.value)) continue
          const violation: Option.Option<string> = ServiceConstruction.violation(
            declaration.value,
            node,
          )
          if (Option.isSome(violation)) {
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
  ): Option.Option<string> {
    const name: string = Option.getOrElse(
      Option.fromUndefinedOr(declaration.name?.text),
      (): string => '<anonymous class>',
    )
    const factory: Option.Option<ts.JSDocTag> = Option.fromUndefinedOr(
      ts
        .getJSDocTags(declaration)
        .find((tag: ts.JSDocTag): boolean => tag.tagName.text === ServiceConstruction.factoryTag),
    )
    if (Option.isSome(factory)) {
      const owner: Option.Option<string> = Option.fromUndefinedOr(
        ts.getTextOfJSDocComment(factory.value.comment),
      )
      if (Option.isSome(owner) && ServiceConstruction.insideFactory(node, owner.value))
        return Option.none()
      return Option.some(
        name +
          ' may only be constructed in its registered factory ' +
          (Option.isSome(owner) ? owner.value : '<unknown>'),
      )
    }
    const staticOnly: boolean =
      Option.isNone(Option.fromUndefinedOr(declaration.heritageClauses)) &&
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
      ? Option.some(name + ' contains only static members and cannot be instantiated')
      : Option.none()
  }

  private static emptyConstructor(member: ts.ConstructorDeclaration): boolean {
    const body: Option.Option<ts.Block> = Option.fromUndefinedOr(member.body)
    return (
      member.parameters.length === 0 && Option.isSome(body) && body.value.statements.length === 0
    )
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
        owner.split('.')[0] === container.name?.text &&
        owner.endsWith('.' + current.name.text)
      )
    }
    return false
  }
}
