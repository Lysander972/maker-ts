import { Option } from 'static-oop-for-aot'
import { existsSync, lstatSync } from 'node:fs'
import { resolve, dirname, posix } from 'node:path'
import ts from 'typescript'
import { AssetError } from './AssetConfig.ts'
import type { AuthorProject } from './AuthorProject.ts'
import type { LanguageSettings } from './MakerConfiguration.ts'
import { BuildOutput } from './BuildOutput.ts'
import { TranslationTable } from './TranslationTable.ts'

export interface LanguageVariant {
  readonly base: string
  readonly code: string
  readonly source: string
}

interface Entry {
  readonly value: string
  readonly site: ts.Expression
}

/**
 * @need implementation: impl-typed-i18n
 */
export class LanguageCatalog {
  public readonly directory: string
  public readonly erased: Set<ts.Node> = new Set()
  public isData(file: ts.SourceFile): boolean {
    return (
      this.data.has(file) &&
      file.statements.every(
        (stmt: ts.Statement): boolean =>
          this.erased.has(stmt) ||
          ts.isImportDeclaration(stmt) ||
          ts.isInterfaceDeclaration(stmt) ||
          ts.isTypeAliasDeclaration(stmt) ||
          ts.isExportDeclaration(stmt),
      )
    )
  }
  private mark(node: ts.Declaration): void {
    this.data.add(node.getSourceFile())
    if (ts.isClassExpression(node) && ts.isVariableDeclaration(node.parent)) {
      this.mark(node.parent)
      return
    }
    this.erased.add(node)
    if (
      ts.isVariableDeclaration(node) &&
      ts.isVariableDeclarationList(node.parent) &&
      node.parent.declarations.every((item: ts.VariableDeclaration): boolean =>
        this.erased.has(item),
      )
    )
      this.erased.add(node.parent.parent)
  }
  private readonly data: Set<ts.SourceFile> = new Set()
  public readonly variants: LanguageVariant[] = []
  public readonly resources: Map<ts.CallExpression, string> = new Map()
  public readonly messages: Map<ts.CallExpression, string> = new Map()
  public readonly settings: LanguageSettings
  private readonly project: AuthorProject
  private readonly names: Map<string, string> = new Map()
  private readonly files: Map<string, Buffer> = new Map()
  private readonly original: Map<string, Entry> = new Map()
  private readonly defaults: Map<string, Entry> = new Map()
  private readonly source: string
  private readonly declaration: string
  private readonly classes: Map<string, ts.ClassLikeDeclaration> = new Map()
  private readonly resolving: Set<ts.Node> = new Set()
  private readonly tables: Map<string, TranslationTable> = new Map()
  private readonly ignored: Set<ts.Node> = new Set()
  private readonly calls: ts.CallExpression[] = []
  /** @throws {AssetError} */
  public constructor(
    project: AuthorProject,
    settings: LanguageSettings,
    identifier: (part: string) => string,
  ) {
    this.project = project
    this.settings = settings
    this.source = resolve(project.root, 'i18n.ts')
    this.declaration = resolve(project.base, '_build/types/maker-resources.d.ts')
    this.directory = resolve(project.base, '.project', settings.translations_dir)
    for (const code of settings.target_langs) {
      if (
        code.length === 0 ||
        Array.from(code).some(
          (c: string): boolean =>
            !Option.fromUndefined(c.codePointAt(0)).mapOr(false, (n: number): boolean =>
              ts.isIdentifierPart(n, ts.ScriptTarget.Latest),
            ) && c !== '-',
        ) ||
        code === settings.source_lang ||
        this.tables.has(code)
      )
        throw new AssetError('.project/i18n.json', '无效或重复的目标语言 ' + code)
      this.names.set('Language_' + identifier(code), code)
      this.tables.set(code, new TranslationTable(this.directory, code, project.base))
    }
  }

  public declarations(): string {
    const found: boolean = existsSync(this.source) || this.project.virtualSources.has(this.source)
    const current: string = found
      ? 'typeof import("../../src/i18n").source'
      : '{readonly text:{};readonly resources:{}}'
    const lines: string[] = [
      "declare module 'maker' {",
      'type GameSource = ' + current,
      "type LanguageSource = {readonly text: Readonly<Record<string,string>>; readonly resources: Readonly<Record<string,import('maker/assets').Asset>>}",
      "export type TextTranslations<S extends LanguageSource> = {readonly [K in keyof S['text']]?: string}",
      `type Extension<T> = T extends \`\${string}.\${infer Tail}\` ? Tail extends \`\${string}.\${string}\` ? Extension<Tail> : Tail : never`,
      `type Matching<T> = T extends \`\${string}.\${infer Ext}\` ? import('maker/assets').Asset & \`\${string}.\${Extension<T>}\` : import('maker/assets').Asset`,
      "export type ResourceTranslations<S extends LanguageSource> = {readonly [K in keyof S['resources']]?: Matching<S['resources'][K]>}",
      'export abstract class Language<Code extends string,S extends LanguageSource>{protected readonly languageCode:Code; protected readonly languageSource:S; abstract readonly text:TextTranslations<S>; abstract readonly resources:ResourceTranslations<S>}',
      `type Slots<T> = T extends \`\${infer Prefix}{\${infer Key}}\${infer Rest}\` ? Key | Slots<Rest> : never`,
      `type Args<K,A extends (number|string)[]=[]> = \`\${A['length']}\` extends K ? Args<K,[...A,number|string]> : A`,
      "export class I18n {private constructor();static text<K extends keyof GameSource['text']>(key:K,...args:Args<Slots<GameSource['text'][K]>>):string;static resource<K extends keyof GameSource['resources']>(key:K):GameSource['resources'][K]}",
    ]
    for (const [name, code] of this.names)
      lines.push(
        'export abstract class ' +
          name +
          '<S extends LanguageSource> extends Language<' +
          JSON.stringify(code) +
          ', S>{}',
      )
    return lines.join('\n') + '\n}'
  }

  public roots(references: ReadonlyMap<ts.Node, string>): string[] {
    const roots: string[] = []
    for (const [node, file] of references) if (!this.ignored.has(node)) roots.push(file)
    return roots
  }
  public write(): void {
    for (const [file, bytes] of this.files) BuildOutput.writeChanged(file, bytes)
  }
  private position(node: ts.Node): string {
    const file: ts.SourceFile = node.getSourceFile()
    const point: ts.LineAndCharacter = file.getLineAndCharacterOfPosition(node.getStart())
    return file.fileName + ':' + String(point.line + 1) + ':' + String(point.character + 1)
  }
  /** @throws {AssetError} */
  private fail(node: ts.Node, message: string): never {
    throw new AssetError(this.position(node), message)
  }
  private static className(node: ts.ClassLikeDeclaration): string {
    return Option.fromUndefined(node.name).mapOr('default', (id: ts.Identifier): string => id.text)
  }
  /** @throws {AssetError} */
  private initializer(node: ts.HasExpressionInitializer): ts.Expression {
    const init: Option<ts.Expression> = Option.fromUndefined(node.initializer)
    if (init.isNone()) this.fail(node, '缺少静态翻译定义 ' + node.getText())
    return init.value
  }
  private definition(node: ts.Node, checker: ts.TypeChecker): Option<ts.Declaration> {
    return Option.fromUndefined(checker.getSymbolAtLocation(node)).flatMap(
      (symbol: ts.Symbol): Option<ts.Declaration> =>
        Option.fromUndefined(
          ((symbol.flags & ts.SymbolFlags.Alias) !== 0 ? checker.getAliasedSymbol(symbol) : symbol)
            .valueDeclaration,
        ),
    )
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
      if (resolve(current.getSourceFile().fileName) !== this.declaration) continue
      const name: string = LanguageCatalog.className(current)
      if (name === 'Language') this.fail(node, '请继承对应的具体语言抽象类')
      const code: Option<string> = Option.fromUndefined(this.names.get(name))
      if (code.isSome()) return code
      break
    }
    return Option.None()
  }
  /** @throws {AssetError} */
  private collect(node: ts.Node, checker: ts.TypeChecker): void {
    if (ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression)) {
      const member: Option<ts.Declaration> = this.definition(node.expression.name, checker)
      if (
        member.isSome() &&
        resolve(member.value.getSourceFile().fileName) === this.declaration &&
        ts.isMethodDeclaration(member.value)
      )
        this.calls.push(node)
    }
    if (!ts.isClassLike(node)) return
    const language: Option<string> = this.language(node, checker)
    if (language.isNone()) return
    this.mark(node)
    if ((ts.getCombinedModifierFlags(node) & ts.ModifierFlags.Abstract) !== 0) return
    const code: string = language.value
    const previous: Option<ts.ClassLikeDeclaration> = Option.fromUndefined(this.classes.get(code))
    if (previous.isSome())
      this.fail(
        node,
        '语言 ' +
          code +
          ' 只能有一个具体实现类 ' +
          LanguageCatalog.className(node) +
          ' 与 ' +
          LanguageCatalog.className(previous.value) +
          ' ' +
          this.position(previous.value),
      )
    this.classes.set(code, node)
  }
  /** @throws {AssetError} */
  private literal(node: ts.Expression, checker: ts.TypeChecker): ts.Expression {
    let value: ts.Expression = node
    const seen: Set<ts.Node> = new Set()
    while (!seen.has(value)) {
      seen.add(value)
      if (
        ts.isAsExpression(value) ||
        ts.isParenthesizedExpression(value) ||
        ts.isSatisfiesExpression(value)
      ) {
        value = value.expression
        continue
      }
      if (!ts.isIdentifier(value)) return value
      const target: Option<ts.Declaration> = this.definition(value, checker)
      if (
        target.isNone() ||
        !ts.isVariableDeclaration(target.value) ||
        (ts.getCombinedNodeFlags(target.value) & ts.NodeFlags.Const) === 0
      )
        break
      this.mark(target.value)
      value = this.initializer(target.value)
    }
    return this.fail(node, '翻译定义须为静态常量')
  }
  /** @throws {AssetError} */
  private fields(
    expression: ts.Expression,
    checker: ts.TypeChecker,
    fields: Map<string, ts.Expression> = new Map(),
  ): Map<string, ts.Expression> {
    const value: ts.Expression = this.literal(expression, checker)
    if (!ts.isObjectLiteralExpression(value) || this.resolving.has(value))
      this.fail(value, '需要静态翻译对象')
    this.resolving.add(value)
    for (const property of value.properties) {
      if (ts.isSpreadAssignment(property)) {
        this.fields(property.expression, checker, fields)
        continue
      }
      if (
        !ts.isPropertyAssignment(property) ||
        (!ts.isIdentifier(property.name) && !ts.isStringLiteral(property.name))
      )
        this.fail(property, '翻译表需要静态键值对')
      const key: string = property.name.text
      const previous: Option<ts.Expression> = Option.fromUndefined(fields.get(key))
      if (previous.isSome())
        this.fail(property, '重复翻译键 ' + key + ' ' + this.position(previous.value))
      fields.set(key, property.initializer)
    }
    this.resolving.delete(value)
    return fields
  }
  /** @throws {AssetError} */
  private entries(
    node: ts.Expression,
    checker: ts.TypeChecker,
    assets: ReadonlyMap<ts.Node, string>,
    resource: boolean,
  ): Map<string, Entry> {
    const result: Map<string, Entry> = new Map()
    for (const [key, site] of this.fields(node, checker)) {
      const value: ts.Expression = this.literal(site, checker)
      if (!resource) {
        if (!ts.isStringLiteralLike(value)) this.fail(value, '需要静态文本 ' + key)
        result.set(key, { value: value.text, site })
      } else {
        const path: Option<string> = Option.fromUndefined(assets.get(value))
        if (path.isNone()) this.fail(value, '请从 maker/assets 选择静态资源 ' + key)
        result.set(key, { value: path.value, site })
        this.ignored.add(value)
      }
    }
    return result
  }
  /** @throws {AssetError} */
  private readSource(
    file: ts.SourceFile,
    checker: ts.TypeChecker,
    assets: ReadonlyMap<ts.Node, string>,
  ): ts.Type {
    const declaration: Option<ts.VariableDeclaration> = Option.fromUndefined(
      file.statements
        .filter(ts.isVariableStatement)
        .flatMap(
          (s: ts.VariableStatement): readonly ts.VariableDeclaration[] =>
            s.declarationList.declarations,
        )
        .find((d: ts.VariableDeclaration): boolean => d.name.getText() === 'source'),
    )
    if (declaration.isNone()) this.fail(file, 'src/i18n.ts 需要导出 source')
    if (
      (ts.getCombinedModifierFlags(declaration.value) & ts.ModifierFlags.Export) === 0 ||
      (ts.getCombinedNodeFlags(declaration.value) & ts.NodeFlags.Const) === 0
    )
      this.fail(declaration.value, '原文须用 export const source 声明')
    this.mark(declaration.value)
    const groups: Map<string, ts.Expression> = this.fields(
      this.initializer(declaration.value),
      checker,
    )
    for (const group of ['text', 'resources']) {
      const node: Option<ts.Expression> = Option.fromUndefined(groups.get(group))
      if (node.isNone()) this.fail(file, '缺少 source.' + group)
      const map: Map<string, Entry> = group === 'text' ? this.original : this.defaults
      for (const [key, item] of this.entries(node.value, checker, assets, group === 'resources'))
        map.set(key, item)
      if (group === 'text') for (const entry of map.values()) this.checkSlots(entry)
    }
    return checker.getTypeAtLocation(declaration.value.name)
  }
  /** @throws {AssetError} */
  private translate(
    code: string,
    node: ts.ClassLikeDeclaration,
    checker: ts.TypeChecker,
    assets: ReadonlyMap<ts.Node, string>,
    source: ts.Type,
  ): void {
    const type: ts.Type = LanguageCatalog.instance(node, checker)

    this.checkContract(type, node, checker, source)
    for (const group of ['text', 'resources']) {
      const field: Option<ts.Declaration> = Option.fromUndefined(type.getProperty(group)).flatMap(
        (symbol: ts.Symbol): Option<ts.Declaration> =>
          Option.fromUndefined(symbol.valueDeclaration),
      )
      if (field.isNone() || !ts.isPropertyDeclaration(field.value))
        this.fail(node, '请声明静态数据 ' + group)
      const resource: boolean = group === 'resources'
      for (const [key, entry] of this.entries(
        this.initializer(field.value),
        checker,
        assets,
        resource,
      )) {
        const base: Option<Entry> = Option.fromUndefined(
          (resource ? this.defaults : this.original).get(key),
        )
        if (base.isNone()) this.fail(entry.site, '不存在翻译键 ' + key)
        if (resource) this.variant(code, base.value.value, entry)
        else this.text(code, base.value.value, entry)
      }
    }
  }
  private static instance(node: ts.ClassLikeDeclaration, checker: ts.TypeChecker): ts.Type {
    const type: ts.Type = checker.getTypeAtLocation(node)
    if (ts.isClassDeclaration(node)) return type
    const symbol: Option<ts.Symbol> = Option.fromUndefined(type.getSymbol())
    return symbol.mapOr(type, (s: ts.Symbol): ts.Type => checker.getDeclaredTypeOfSymbol(s))
  }
  /** @throws {AssetError} */
  private checkContract(
    type: ts.Type,
    node: ts.ClassLikeDeclaration,
    checker: ts.TypeChecker,
    source: ts.Type,
  ): void {
    const contract: Option<ts.Symbol> = Option.fromUndefined(type.getProperty('languageSource'))
    if (contract.isNone() || checker.getTypeOfSymbolAtLocation(contract.value, node) !== source)
      this.fail(node, '语言实现必须使用 typeof source')
  }
  /** @throws {AssetError} */
  private variant(code: string, base: string, entry: Entry): void {
    if (posix.extname(base) !== posix.extname(entry.value))
      this.fail(entry.site, '变体格式与默认资源不一致 ' + base)
    if (this.settings.enabled) this.variants.push({ base, code, source: entry.value })
  }
  /** @format-exempt Maker 翻译表使用位置、命名及格式化占位符。 */
  private static markers(value: string): string {
    const slots: string[] = []
    const ordered: string[] = []
    const marker: RegExp = new RegExp('\\{\\w+\\}|%%|%[ds]', 'g')
    value.replace(marker, (item: string): string => {
      if (item.startsWith('{')) slots.push(item)
      else ordered.push(item)
      return item
    })
    return JSON.stringify([slots.sort(), ordered])
  }
  /** @throws {AssetError} */
  private text(code: string, source: string, entry: Entry): void {
    if (entry.value === '') return
    if (LanguageCatalog.markers(source) !== LanguageCatalog.markers(entry.value))
      this.fail(entry.site, '译文占位符与原文不一致 ' + source)
    const table: Option<TranslationTable> = Option.fromUndefined(this.tables.get(code))
    if (table.isSome()) table.value.add(source, entry.value, this.position(entry.site))
  }
  /** @format-exempt Maker 位置占位符按从零开始的数字编号。
   * @throws {AssetError}
   */
  private checkSlots(entry: Entry): void {
    const indices: Set<number> = new Set()
    const pattern: RegExp = new RegExp('\\{(\\d+)\\}', 'g')
    entry.value.replace(pattern, (raw: string, index: string): string => {
      indices.add(Number(index))
      return raw
    })
    for (const i of indices)
      if (i >= indices.size) this.fail(entry.site, '位置参数必须从 {0} 开始连续编号')
  }
  /** @throws {AssetError} */
  private bind(call: ts.CallExpression): void {
    const key: Option<ts.Expression> = Option.fromUndefined(call.arguments[0])
    if (key.isNone() || !ts.isStringLiteralLike(key.value))
      this.fail(call, '翻译键需要字符串字面量')
    const resource: boolean =
      ts.isPropertyAccessExpression(call.expression) && call.expression.name.text === 'resource'
    const entry: Option<Entry> = Option.fromUndefined(
      (resource ? this.defaults : this.original).get(key.value.text),
    )
    if (entry.isNone()) this.fail(call, '未定义的翻译键 ' + key.value.text)
    if (resource) this.resources.set(call, entry.value.value)
    else this.messages.set(call, entry.value.value)
  }
  /** @throws {AssetError} */
  public analyze(program: ts.Program, assets: ReadonlyMap<ts.Node, string>): void {
    const checker: ts.TypeChecker = program.getTypeChecker()
    const visit = (node: ts.Node): void => {
      this.collect(node, checker)
      ts.forEachChild(node, visit)
    }
    for (const file of program.getSourceFiles())
      if (
        !file.isDeclarationFile &&
        !this.project.libraries.has(resolve(file.fileName)) &&
        !this.project.outside(this.project.root, file.fileName)
      )
        visit(file)
    const file: Option<ts.SourceFile> = Option.fromUndefined(program.getSourceFile(this.source))
    if (file.isSome()) {
      const source: ts.Type = this.readSource(file.value, checker, assets)
      for (const [code, node] of this.classes) this.translate(code, node, checker, assets, source)
      for (const call of this.calls) this.bind(call)
    } else if (this.classes.size > 0 || this.calls.length > 0)
      throw new AssetError(this.source, '缺少翻译原文 source')
    if (this.settings.enabled) this.planTables()
  }
  /** @throws {AssetError} */
  private planTables(): void {
    this.checkDirectory()
    for (const table of this.tables.values())
      for (const [path, bytes] of table.plan()) this.files.set(path, bytes)
  }
  /** @throws {AssetError} */
  private checkDirectory(): void {
    if (
      this.project.outside(this.project.base, this.directory) ||
      this.directory === this.project.base ||
      this.project.isOutput(this.directory)
    )
      throw new AssetError(this.directory, '翻译表必须位于工程内的独立数据目录')
    for (let dir: string = this.directory; dir !== this.project.base; dir = dirname(dir))
      if (existsSync(dir) && lstatSync(dir).isSymbolicLink())
        throw new AssetError(dir, '翻译目录不能是链接')
  }
}
