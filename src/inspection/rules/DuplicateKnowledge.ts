import { Option } from 'static-oop-for-aot'
import ts from 'typescript'
import { DuplicateScope } from './DuplicateScope.ts'

interface Vocabulary {
  readonly name: string
  readonly relativePath: string
  readonly line: number
  readonly kind: VocabularyKind
}

enum VocabularyKind {
  Enum = 'enum',
  TypeAlias = 'type-alias',
  Collection = 'collection',
}

/** @anchor duplicate-knowledge */
export class DuplicateKnowledge {
  private constructor() {}

  /** @anchor duplicate-knowledge */
  public static scan(
    sources: IterableIterator<readonly [string, string]>,
  ): ReadonlyMap<string, string> {
    const vocabularies: Map<string, Vocabulary[]> = new Map()
    for (const [relativePath, text] of sources) {
      if (!DuplicateScope.includes(relativePath)) continue
      const file: ts.SourceFile = ts.createSourceFile(relativePath, text, ts.ScriptTarget.Latest)
      DuplicateKnowledge.collect(file, (key: string, found: Vocabulary): void => {
        const matches: Option<Vocabulary[]> = Option.fromUndefined(vocabularies.get(key))
        if (matches.isSome()) matches.value.push(found)
        else vocabularies.set(key, [found])
      })
    }
    const findings: Map<string, string> = new Map()
    for (const [values, declarations] of vocabularies) {
      for (const [index, first] of declarations.entries()) {
        for (const second of declarations.slice(index + 1)) {
          const origins: string[] = [
            first.relativePath + ':' + first.name,
            second.relativePath + ':' + second.name,
          ].sort()
          const strict: boolean =
            first.kind === VocabularyKind.Enum && second.kind === VocabularyKind.Enum
          const key: string =
            (strict ? 'strict:' : 'ratchet:') + JSON.stringify([values, ...origins])
          findings.set(
            key,
            `${first.relativePath}:${String(first.line)}: ${first.name} 与 ${second.relativePath}:${String(second.line)} 的 ${second.name} 重复定义同一词表 ${values}。复用同一声明。`,
          )
        }
      }
    }
    return findings
  }

  private static collect(file: ts.SourceFile, add: (key: string, found: Vocabulary) => void): void {
    const visit = (node: ts.Node, owners: readonly string[]): void => {
      const declaration: Option<readonly [string, readonly ts.Node[], VocabularyKind]> =
        DuplicateKnowledge.declaration(node)
      if (declaration.isSome()) {
        const [name, members, kind]: readonly [string, readonly ts.Node[], VocabularyKind] =
          declaration.value
        const values: string[] = members.flatMap((member: ts.Node): string[] => {
          const value: ts.Node = ts.isLiteralTypeNode(member) ? member.literal : member
          return ts.isStringLiteralLike(value) ? [value.text] : []
        })
        const minimum: number = kind === VocabularyKind.Enum ? 1 : 4
        const unique: Set<string> = new Set(values)
        if (values.length === members.length && unique.size >= minimum) {
          const key: string = JSON.stringify([...unique].sort())
          const found: Vocabulary = {
            name: [...owners, name].join('.'),
            relativePath: file.fileName,
            line: file.getLineAndCharacterOfPosition(node.getStart(file)).line + 1,
            kind,
          }
          add(key, found)
        }
      }
      const owner: Option<ts.DeclarationName> =
        ts.isClassDeclaration(node) ||
        ts.isFunctionDeclaration(node) ||
        ts.isMethodDeclaration(node)
          ? Option.fromUndefined(node.name)
          : Option.None()
      const nextOwners: readonly string[] = owner.isSome()
        ? [...owners, owner.value.getText(file)]
        : owners
      ts.forEachChild(node, (child: ts.Node): void => {
        visit(child, nextOwners)
      })
    }
    visit(file, [])
  }

  /** @fallback 枚举成员没有显式初始值时，保留声明节点以表明其值来自自动编号。 */
  private static enumValue(this: void, member: ts.EnumMember): ts.Node {
    return Option.fromUndefined<ts.Node>(member.initializer).getOr(member)
  }
  private static declaration(
    node: ts.Node,
  ): Option<readonly [string, readonly ts.Node[], VocabularyKind]> {
    if (ts.isTypeAliasDeclaration(node) && ts.isUnionTypeNode(node.type))
      return Option.Some([node.name.text, node.type.types, VocabularyKind.TypeAlias])
    if (ts.isEnumDeclaration(node))
      return Option.Some([
        node.name.text,
        node.members.map(DuplicateKnowledge.enumValue),
        VocabularyKind.Enum,
      ])
    if (
      !(ts.isVariableDeclaration(node) || ts.isPropertyDeclaration(node)) ||
      !ts.isIdentifier(node.name)
    )
      return Option.None()
    let value: Option<ts.Expression> = Option.fromUndefined(node.initializer)
    if (value.isSome() && ts.isCallExpression(value.value)) {
      const call: ts.CallExpression = value.value
      if (
        ts.isPropertyAccessExpression(call.expression) &&
        ts.isIdentifier(call.expression.expression) &&
        ((call.expression.expression.text === 'z' && call.expression.name.text === 'enum') ||
          (call.expression.expression.text === 'Object' && call.expression.name.text === 'freeze'))
      )
        value = Option.fromUndefined(call.arguments[0])
    }
    if (
      value.isSome() &&
      ts.isNewExpression(value.value) &&
      ts.isIdentifier(value.value.expression) &&
      value.value.expression.text === 'Set'
    )
      value = Option.fromUndefined(value.value.arguments).flatMap(
        (args: readonly ts.Expression[]): Option<ts.Expression> => Option.fromUndefined(args.at(0)),
      )
    if (value.isSome() && ts.isArrayLiteralExpression(value.value))
      return Option.Some([node.name.text, value.value.elements, VocabularyKind.Collection])
    return Option.None()
  }
}
