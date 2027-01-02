import { Dict, Option } from 'static-oop-for-aot'
import assert from 'node:assert/strict'
import ts from 'typescript'
import * as lua from 'typescript-to-lua'
import { transformExpressionList } from 'typescript-to-lua/dist/transformation/visitors/expression-list.js'
import { resolve } from 'node:path'
import { LuaProject } from './LuaProject.ts'
import type { StaticResources } from './StaticResources.ts'
import type { LanguageCatalog } from './LanguageCatalog.ts'
import type { AssetError } from './AssetConfig.ts'
/**
 * @need implementation: impl-typed-i18n
 */
export class I18nPlugin implements lua.Plugin {
  private readonly resources: StaticResources
  private readonly catalog: LanguageCatalog
  private readonly classes: Map<string, ts.ClassLikeDeclaration> = new Map()
  private readonly calls: ts.CallExpression[] = []
  public constructor(resources: StaticResources) {
    this.resources = resources
    this.catalog = resources.catalog
  }
  /**
   * @throws {AssetError}
   */
  public prepare(program: ts.Program, sources: readonly ts.SourceFile[]): void {
    const checker: ts.TypeChecker = program.getTypeChecker()
    const visit = (node: ts.Node): void => {
      this.collect(node, checker)
      ts.forEachChild(node, visit)
    }
    for (const file of sources) visit(file)
    this.catalog.analyze(program, this.resources.assetReferences, this.classes, this.calls)
  }
  public scripts(sources: readonly ts.SourceFile[]): ts.SourceFile[] {
    return sources.filter((file: ts.SourceFile): boolean => !this.catalog.isData(file))
  }
  public readonly visitors: lua.Visitors = {
    ...Dict.fromEntries([
      [
        ts.SyntaxKind.ClassDeclaration,
        (node: ts.ClassDeclaration, context: lua.TransformationContext): lua.Statement[] =>
          this.catalog.erased.has(node) ? [] : context.superTransformStatements(node),
      ],
    ]),
    ...Dict.fromEntries([
      [
        ts.SyntaxKind.VariableStatement,
        (node: ts.VariableStatement, context: lua.TransformationContext): lua.Statement[] =>
          this.catalog.erased.has(node) ? [] : context.superTransformStatements(node),
      ],
    ]),

    ...Dict.fromEntries([
      [ts.SyntaxKind.CallExpression, { priority: 2, transform: this.call.bind(this) }],
    ]),
    ...Dict.fromEntries([
      [ts.SyntaxKind.ImportDeclaration, { priority: 2, transform: this.importBindings.bind(this) }],
    ]),
  }
  private static className(node: ts.ClassLikeDeclaration): string {
    return Option.fromUndefined(node.name).mapOr('default', (id: ts.Identifier): string => id.text)
  }

  /** @throws {AssetError} */
  private language(node: ts.ClassLikeDeclaration, checker: ts.TypeChecker): Option<string> {
    let current: ts.ClassLikeDeclaration = node
    const seen: Set<ts.Node> = new Set()
    while (!seen.has(current)) {
      seen.add(current)
      const parent: Option<ts.ExpressionWithTypeArguments> = Option.fromUndefined(
        current.heritageClauses,
      )
        .flatMap((clauses: readonly ts.HeritageClause[]): Option<ts.HeritageClause> =>
          Option.fromUndefined(
            clauses.find(
              (c: ts.HeritageClause): boolean => c.token === ts.SyntaxKind.ExtendsKeyword,
            ),
          ),
        )
        .flatMap((c: ts.HeritageClause): Option<ts.ExpressionWithTypeArguments> =>
          Option.fromUndefined(c.types[0]),
        )
      if (parent.isNone()) break
      const base: Option<ts.Declaration> = Option.fromUndefined(
        checker.getTypeAtLocation(parent.value.expression).getSymbol(),
      ).flatMap((symbol: ts.Symbol): Option<ts.Declaration> =>
        Option.fromUndefined(symbol.valueDeclaration),
      )
      if (base.isNone() || !ts.isClassLike(base.value)) break
      current = base.value
      if (resolve(current.getSourceFile().fileName) !== this.catalog.declaration) continue
      const name: string = I18nPlugin.className(current)
      if (name === 'Language') this.catalog.fail(node, '请继承对应的具体语言抽象类')
      const code: Option<string> = this.catalog.languageCode(name)
      if (code.isSome()) return code
      break
    }
    return Option.None()
  }
  /** @throws {AssetError} */
  private collect(node: ts.Node, checker: ts.TypeChecker): void {
    if (ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression)) {
      const member: Option<ts.Declaration> = this.catalog.definition(node.expression.name, checker)
      if (
        member.isSome() &&
        resolve(member.value.getSourceFile().fileName) === this.catalog.declaration &&
        ts.isMethodDeclaration(member.value)
      )
        this.calls.push(node)
    }
    if (!ts.isClassLike(node)) return
    const language: Option<string> = this.language(node, checker)
    if (language.isNone()) return
    this.catalog.mark(node)
    if ((ts.getCombinedModifierFlags(node) & ts.ModifierFlags.Abstract) !== 0) return
    const code: string = language.value
    const previous: Option<ts.ClassLikeDeclaration> = Option.fromUndefined(this.classes.get(code))
    if (previous.isSome())
      this.catalog.fail(
        node,
        '语言 ' +
          code +
          ' 只能有一个具体实现类 ' +
          I18nPlugin.className(node) +
          ' 与 ' +
          I18nPlugin.className(previous.value) +
          ' ' +
          this.catalog.position(previous.value),
      )
    this.classes.set(code, node)
  }

  private importBindings(
    statement: ts.ImportDeclaration,
    context: lua.TransformationContext,
  ): lua.Statement[] {
    const file: Option<ts.SourceFile> = LuaProject.importSource(statement, context)
    if (file.isSome() && this.catalog.isData(file.value)) return []
    const clause: Option<ts.ImportClause> = Option.fromUndefined(statement.importClause)
    if (clause.isNone()) return context.superTransformStatements(statement)
    const names: Option<ts.NamedImportBindings> = Option.fromUndefined(clause.value.namedBindings)
    if (names.isNone() || !ts.isNamedImports(names.value))
      return context.superTransformStatements(statement)
    const keep: ts.ImportSpecifier[] = names.value.elements.filter(
      (item: ts.ImportSpecifier): boolean =>
        !this.catalog
          .definition(item.name, context.checker)
          .mapOr(
            false,
            (target: ts.Declaration): boolean =>
              this.catalog.erased.has(target) ||
              resolve(target.getSourceFile().fileName) === this.catalog.declaration,
          ),
    )
    if (keep.length === names.value.elements.length)
      return context.superTransformStatements(statement)
    if (
      keep.every((item: ts.ImportSpecifier): boolean => item.isTypeOnly) &&
      Option.fromUndefined(clause.value.name).isNone()
    )
      return []
    const updated: ts.NamedImports = ts.factory.updateNamedImports(names.value, keep)
    const visit = (node: ts.Node): ts.Node => {
      if (node === names.value) return updated
      return ts.isImportClause(node) ? ts.visitEachChild(node, visit, undefined) : node
    }
    return context.superTransformStatements(ts.visitEachChild(statement, visit, undefined))
  }
  /**
   * @format-exempt Maker 原文中的数字位置参数为 {0}、{1} 等。
   * @need implementation: impl-typed-i18n
   */
  private translate(
    node: ts.CallExpression,
    context: lua.TransformationContext,
    text: string,
  ): lua.Expression {
    const source: lua.StringLiteral = lua.createStringLiteral(text, node)
    const args: lua.Expression[] = transformExpressionList(context, node.arguments.slice(1))
    if (this.catalog.settings.enabled)
      return lua.createCallExpression(lua.createIdentifier('_tr'), [source, ...args], node)
    if (args.length === 0) return source
    const keys: lua.Identifier[] = args.map((_: lua.Expression, i: number): lua.Identifier =>
      lua.createIdentifier('arg' + String(i)),
    )
    const values: lua.Expression[] = []
    let offset: number = 0
    let opening: number = text.indexOf('{', offset)
    while (opening >= 0) {
      const closing: number = text.indexOf('}', opening + 1)
      if (closing < 0) break
      const token: string = text.slice(opening + 1, closing)
      const digits: string[] = token.split('')
      if (
        digits.length > 0 &&
        digits.every((digit: string): boolean => digit >= '0' && digit <= '9')
      ) {
        const index: number = Number(token)
        const key: Option<lua.Identifier> = Option.fromUndefined(keys.at(index))
        assert.ok(key.isSome())
        values.push(
          lua.createStringLiteral(text.slice(offset, opening)),
          lua.createCallExpression(lua.createIdentifier('tostring'), [key.get()]),
        )
        offset = closing + 1
      }
      opening = text.indexOf('{', opening + 1)
    }
    const value: lua.Expression = values.reduceRight(
      (right: lua.Expression, left: lua.Expression): lua.Expression =>
        lua.createBinaryExpression(left, right, lua.SyntaxKind.ConcatOperator),
      lua.createStringLiteral(text.slice(offset)),
    )
    const format: lua.FunctionExpression = lua.createFunctionExpression(
      lua.createBlock([lua.createReturnStatement([value])]),
      keys,
    )
    return lua.createCallExpression(lua.createParenthesizedExpression(format), args, node)
  }

  private call(node: ts.CallExpression, context: lua.TransformationContext): lua.Expression {
    const asset: Option<string> = this.resources.reference(node)
    if (asset.isSome()) return lua.createStringLiteral(asset.value, node)
    const message: Option<string> = Option.fromUndefined(this.catalog.messages.get(node))
    if (message.isSome()) return this.translate(node, context, message.value)

    return context.superTransformExpression(node)
  }
}
