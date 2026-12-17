import ts from 'typescript'
import type { Diagnostic } from '../Diagnostic.ts'
import { Option } from 'effect'

export class CheckedExceptionRules {
  private constructor() {}

  public static check(source: ts.SourceFile): readonly Diagnostic[] {
    const diagnostics: Diagnostic[] = []
    const visit: (node: ts.Node) => void = (node: ts.Node): void => {
      const body: Option.Option<ts.ConciseBody> = CheckedExceptionRules.body(node)
      if (Option.isSome(body) && ts.isFunctionLike(node)) {
        const declared: boolean = ts
          .getJSDocTags(node)
          .some((tag: ts.JSDocTag): boolean => tag.tagName.text === 'throws')
        if (!declared) {
          let reports: number = 0
          const inspect: (child: ts.Node) => void = (child: ts.Node): void => {
            if (
              ts.isNewExpression(child) &&
              ts.isIdentifier(child.expression) &&
              child.expression.text.endsWith('Error')
            )
              reports += 1
            ts.forEachChild(child, inspect)
          }
          inspect(body.value)
          if (reports > 0) {
            const position: ts.LineAndCharacter = source.getLineAndCharacterOfPosition(
              node.getStart(source),
            )
            diagnostics.push({
              file: source.fileName,
              line: position.line + 1,
              column: position.character + 1,
              rule: 'TK051',
              message: '缺少覆盖所抛出异常的 JSDoc @throws 契约。',
            })
          }
        }
      }
      ts.forEachChild(node, visit)
    }
    visit(source)
    return diagnostics
  }

  private static body(node: ts.Node): Option.Option<ts.ConciseBody> {
    if (ts.isFunctionDeclaration(node)) return Option.fromUndefinedOr(node.body)
    if (ts.isMethodDeclaration(node)) return Option.fromUndefinedOr(node.body)
    if (ts.isConstructorDeclaration(node)) return Option.fromUndefinedOr(node.body)
    if (ts.isGetAccessorDeclaration(node)) return Option.fromUndefinedOr(node.body)
    if (ts.isSetAccessorDeclaration(node)) return Option.fromUndefinedOr(node.body)
    if (ts.isFunctionExpression(node)) return Option.some(node.body)
    if (ts.isArrowFunction(node)) return Option.some(node.body)
    return Option.none()
  }
}
