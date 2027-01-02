import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { Option } from 'static-oop-for-aot'
import { OutputConflict } from './StaticResources.ts'
import ts from 'typescript'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { MakerPackage } from '../workspace/MakerPackage.ts'
import type { AuthorProject } from './AuthorProject.ts'

/**
 * @need implementation: impl-game-install
 * @need implementation: impl-sdk-return-contract
 */
export class GameLibraries {
  private constructor() {}

  private static readonly runtimeExports: ReadonlySet<string> = new Set([
    'CheckedException',
    'UncheckedException',
    'Option',
  ])
  private static readonly sources: ReadonlyMap<string, string> = new Map([
    [
      'static-oop-for-aot',
      `
export class CheckedException extends Error {}
export abstract class UncheckedException extends Error {}
export class Option<T> {
  private static readonly empty = new Option<never>('None')
  public static readonly P = {
    Some: <A>(value: A) => ({ tag: 'Some', value }),
    None: { tag: 'None' },
  }
  public readonly tag: string
  public readonly value: T | undefined
  private constructor(tag: string, value?: T) {
    this.tag = tag
    this.value = value
  }
  public static Some<A>(value: A): Option<A> { return new Option('Some', value) }
  public static None<A>(): Option<A> { return Option.empty }
  public static fromNullable<A>(value: A): Option<A> {
    return value == null ? Option.None<A>() : Option.Some(value)
  }
  public static readonly fromNull = Option.fromNullable
  public static readonly fromUndefined = Option.fromNullable
  public static fromPredicate<A>(value: A, predicate: (x: A) => boolean): Option<A> {
    return predicate(value) ? Option.Some(value) : Option.None<A>()
  }
  public static isOption(value: unknown): boolean { return value instanceof Option }
  public static equals<A>(a: Option<A>, b: Option<A>, equals: (x: A, y: A) => boolean): boolean {
    return a.isSome() && b.isSome() ? equals(a.get(), b.get()) : a.tag === b.tag
  }
  public static all<A>(items: Option<A>[]): Option<A[]> {
    const values: A[] = []
    for (const item of items) {
      if (item.isNone()) return Option.None<A[]>()
      values.push(item.get())
    }
    return Option.Some(values)
  }
  public static allFromDict<A>(items: Record<string, Option<A>>): Option<Record<string, A>> {
    const values: Record<string, A> = {}
    for (const [key, item] of Object.entries(items)) {
      if (item.isNone()) return Option.None<Record<string, A>>()
      values[key] = item.get()
    }
    return Option.Some(values)
  }
  public static fromJSON<A>(item: {tag: string, value: A}): Option<A> {
    return item.tag === 'None' ? Option.None<A>() : Option.Some(item.value)
  }
  public isSome(): boolean { return this.tag === 'Some' }
  public isNone(): boolean { return this.tag === 'None' }
  public get(): T { return this.value! }
  public getOr(other: T): T { return this.isSome() ? this.get() : other }
  public getWithDefault(other: T): T { return this.getOr(other) }
  public orElse(other: Option<T>): Option<T> { return this.isSome() ? this : other }
  public map<B>(fn: (value: T) => B): Option<B> {
    return this.isSome() ? Option.Some(fn(this.get())) : Option.None<B>()
  }
  public mapOr<B>(other: B, fn: (value: T) => B): B {
    return this.isSome() ? fn(this.get()) : other
  }
  public flatMap<B>(fn: (value: T) => Option<B>): Option<B> {
    return this.isSome() ? fn(this.get()) : Option.None<B>()
  }
  public filter(fn: (value: T) => boolean): Option<T> {
    return this.isSome() && fn(this.get()) ? this : Option.None<T>()
  }
  public match<B>(cases: {Some: (value: T) => B, None: () => B}): B {
    return this.isSome() ? cases.Some(this.get()) : cases.None()
  }
  public tap(fn: (value: Option<T>) => void): Option<T> { fn(this); return this }
  public tapSome(fn: (value: T) => void): Option<T> {
    if (this.isSome()) fn(this.get())
    return this
  }
  public toUndefined(): T | undefined { return this.value }
  public toNull(): T | null { return this.isSome() ? this.get() : null }
  public toJSON() { return { __boxed_type__: 'Option', tag: this.tag, value: this.value } }
}
`,
    ],
  ])

  public static diagnostics(
    program: ts.Program,
    scripts: readonly ts.SourceFile[],
    project: AuthorProject,
  ): ts.Diagnostic[] {
    const errors: ts.Diagnostic[] = []
    const checker: ts.TypeChecker = program.getTypeChecker()
    const optionToResult: ReadonlySet<ts.Declaration> = GameLibraries.optionToResult(
      checker,
      scripts,
    )
    const report = (site: ts.Node, name: string): void => {
      errors.push({
        category: ts.DiagnosticCategory.Error,
        code: 9009,
        file: site.getSourceFile(),
        start: site.getStart(),
        length: site.getWidth(),
        messageText: 'static-oop-for-aot 的 ' + name + ' 缺少 Lua 运行实现',
      })
    }
    const visit = (node: ts.Node): void => {
      if (ts.isTypeNode(node)) return
      if (ts.isImportDeclaration(node) && GameLibraries.runtime(node.moduleSpecifier))
        GameLibraries.checkImport(node, report)
      if (ts.isExportDeclaration(node) && !node.isTypeOnly) GameLibraries.checkExport(node, report)
      if (ts.isPropertyAccessExpression(node))
        GameLibraries.checkAccess(checker, node, optionToResult, report)
      ts.forEachChild(node, visit)
    }
    for (const source of scripts) {
      if (!project.virtualSources.has(resolve(source.fileName))) {
        for (const item of ts.preProcessFile(source.text).importedFiles) {
          if (item.fileName !== 'maker/internal') continue
          errors.push({
            category: ts.DiagnosticCategory.Error,
            code: 9010,
            file: source,
            start: item.pos,
            length: item.end - item.pos,
            messageText: 'maker/internal 仅供 SDK 封装使用，游戏从 maker 导入',
          })
        }
      }
      if (source.text.includes('static-oop-for-aot') || source.text.includes('toResult'))
        visit(source)
    }
    return errors
  }

  private static runtime(node: ts.Expression): boolean {
    return ts.isStringLiteral(node) && node.text === 'static-oop-for-aot'
  }

  private static checkImport(
    statement: ts.ImportDeclaration,
    report: (site: ts.Node, name: string) => void,
  ): void {
    const clause: Option<ts.ImportClause> = Option.fromUndefined(statement.importClause)
    if (
      clause.isNone() ||
      Option.fromUndefined(clause.value.phaseModifier).mapOr(
        false,
        (modifier: ts.ImportPhaseModifierSyntaxKind): boolean =>
          modifier === ts.SyntaxKind.TypeKeyword,
      )
    )
      return
    const bindings: Option<ts.NamedImportBindings> = Option.fromUndefined(
      clause.value.namedBindings,
    )
    if (bindings.isSome() && ts.isNamedImports(bindings.value))
      GameLibraries.checkNames(bindings.value.elements, report)
  }

  private static checkExport(
    statement: ts.ExportDeclaration,
    report: (site: ts.Node, name: string) => void,
  ): void {
    const source: Option<ts.Expression> = Option.fromUndefined(statement.moduleSpecifier)
    if (source.isNone() || !GameLibraries.runtime(source.value)) return
    const clause: Option<ts.NamedExportBindings> = Option.fromUndefined(statement.exportClause)
    if (clause.isSome() && ts.isNamedExports(clause.value))
      GameLibraries.checkNames(clause.value.elements, report)
    else report(statement, '完整模块')
  }

  private static checkNames(
    elements: readonly ts.Node[],
    report: (site: ts.Node, name: string) => void,
  ): void {
    for (const item of elements) {
      if (!ts.isImportSpecifier(item) && !ts.isExportSpecifier(item)) continue
      const name: string = Option.fromUndefined(item.propertyName).mapOr(
        item.name.text,
        (key: ts.ModuleExportName): string => key.text,
      )
      if (!item.isTypeOnly && !GameLibraries.runtimeExports.has(name)) report(item, name)
    }
  }

  private static optionToResult(
    checker: ts.TypeChecker,
    scripts: readonly ts.SourceFile[],
  ): ReadonlySet<ts.Declaration> {
    for (const script of scripts) {
      for (const statement of script.statements) {
        if (!ts.isImportDeclaration(statement) || !GameLibraries.runtime(statement.moduleSpecifier))
          continue
        const moduleSymbol: Option<ts.Symbol> = Option.fromUndefined(
          checker.getSymbolAtLocation(statement.moduleSpecifier),
        )
        if (moduleSymbol.isNone()) continue
        const declarations: Option<readonly ts.Declaration[]> = GameLibraries.toResultDeclarations(
          checker,
          moduleSymbol.value,
        )
        if (declarations.isSome()) return new Set(declarations.value)
      }
    }
    return new Set()
  }

  private static toResultDeclarations(
    checker: ts.TypeChecker,
    moduleSymbol: ts.Symbol,
  ): Option<readonly ts.Declaration[]> {
    const exported: Option<ts.Symbol> = Option.fromUndefined(
      checker
        .getExportsOfModule(moduleSymbol)
        .find((symbol: ts.Symbol): boolean => symbol.name === 'Option'),
    )
    if (exported.isNone()) return Option.None()
    const option: ts.Symbol = checker.getAliasedSymbol(exported.value)
    return Option.fromUndefined(
      checker.getPropertyOfType(checker.getDeclaredTypeOfSymbol(option), 'toResult'),
    ).flatMap((member: ts.Symbol): Option<readonly ts.Declaration[]> =>
      Option.fromUndefined(member.getDeclarations()),
    )
  }
  private static checkAccess(
    checker: ts.TypeChecker,
    node: ts.PropertyAccessExpression,
    optionToResult: ReadonlySet<ts.Declaration>,
    report: (site: ts.Node, name: string) => void,
  ): void {
    if (GameLibraries.runtimeExports.has(node.name.text)) return
    if (node.name.text === 'toResult') {
      const method: Option<ts.Symbol> = Option.fromUndefined(checker.getSymbolAtLocation(node.name))
      if (
        method.isSome() &&
        Option.fromUndefined(method.value.getDeclarations()).mapOr(
          false,
          (declarations: readonly ts.Declaration[]): boolean =>
            declarations.some((declaration: ts.Declaration): boolean =>
              optionToResult.has(declaration),
            ),
        )
      )
        report(node.name, 'Option.toResult')
    }
    if (!ts.isIdentifier(node.expression)) return
    const owner: Option<ts.Declaration> = Option.fromUndefined(
      checker.getSymbolAtLocation(node.expression),
    ).flatMap((symbol: ts.Symbol): Option<ts.Declaration> =>
      Option.fromUndefined(symbol.declarations).flatMap(
        (declarations: readonly ts.Declaration[]): Option<ts.Declaration> =>
          Option.fromUndefined(declarations[0]),
      ),
    )
    if (
      owner.isSome() &&
      ts.isNamespaceImport(owner.value) &&
      GameLibraries.runtime(owner.value.parent.parent.moduleSpecifier)
    )
      report(node.name, node.name.text)
  }

  public static readonly names: ReadonlySet<string> = new Set([
    ...GameLibraries.sources.keys(),
    'maker',
    'maker-ts',
  ])
  public static path(project: AuthorProject, name: string): string {
    if (name === 'maker' || name === 'maker-ts')
      return resolve(project.root, '__maker_sdk/index.ts')
    return resolve(project.root, '__maker_' + name + '.ts')
  }

  /**
   * @need implementation: impl-json-stringify
   */
  public static jsonTarget(node: ts.CallExpression): Option<ts.Identifier> {
    const access: ts.LeftHandSideExpression = node.expression
    if (
      ts.isPropertyAccessExpression(access) &&
      (access.name.text === 'stringify' || access.name.text === 'parse') &&
      ts.isIdentifier(access.expression) &&
      access.expression.text === 'JSON'
    )
      return Option.Some(access.expression)
    return Option.None()
  }

  public static usesJson(source: ts.SourceFile, matches: (id: ts.Identifier) => boolean): boolean {
    if (!source.text.includes('stringify') && !source.text.includes('parse')) return false
    const visit = (node: ts.Node): boolean =>
      (ts.isCallExpression(node) && GameLibraries.jsonTarget(node).mapOr(false, matches)) ||
      Option.fromUndefined(ts.forEachChild(node, visit)).mapOr(
        false,
        (found: boolean): boolean => found,
      )
    return visit(source)
  }

  private static gameImports(project: AuthorProject, inputs: readonly string[]): Set<string> {
    const imports: Set<string> = new Set()
    for (const file of inputs) {
      if (file.endsWith('.d.ts')) continue
      const input: Option<ts.SourceFile> = Option.fromUndefined(
        project.virtualSources.get(resolve(file)),
      )
      const text: string = input.isSome() ? input.value.text : readFileSync(file, 'utf8')
      for (const item of ts.preProcessFile(text).importedFiles) imports.add(item.fileName)
      if (
        !imports.has('maker') &&
        !imports.has('maker-ts') &&
        text.includes('JSON') &&
        GameLibraries.usesJson(
          input.isSome() ? input.value : ts.createSourceFile(file, text, ts.ScriptTarget.Latest),
          (): boolean => true,
        )
      )
        imports.add('maker')
    }
    return imports
  }

  /** @throws {OutputConflict} */
  public static register(
    project: AuthorProject,
    inputs: readonly string[],
    sdk: URL,
    stackSource: string,
  ): readonly string[] {
    const declarations: string[] = [
      fileURLToPath(new URL('src/compiler/runtime/lua.d.ts', MakerPackage.locate())),
    ]
    GameLibraries.source(
      project,
      stackSource,
      readFileSync(new URL('src/compiler/runtime/stack.ts', MakerPackage.locate()), 'utf8'),
    )
    const imports: Set<string> = GameLibraries.gameImports(project, inputs)
    if (imports.has('maker') || imports.has('maker-ts')) {
      declarations.push(fileURLToPath(new URL('raw.d.ts', sdk)))
      const facade: URL = new URL('facade/', sdk)
      for (const name of readdirSync(facade, { recursive: true, encoding: 'utf8' })) {
        if (!name.endsWith('.ts')) continue
        const code: string = readFileSync(new URL(name.replaceAll('\\', '/'), facade), 'utf8')
        GameLibraries.source(project, resolve(project.root, '__maker_sdk', name), code)
        for (const item of ts.preProcessFile(code).importedFiles) imports.add(item.fileName)
      }
    }
    for (const [name, code] of GameLibraries.sources) {
      if (!imports.has(name)) continue
      GameLibraries.source(project, GameLibraries.path(project, name), code)
    }
    return declarations
  }

  /** @throws {OutputConflict} */
  private static source(project: AuthorProject, path: string, code: string): void {
    if (existsSync(path)) throw new OutputConflict(path, '游戏源码与运行库重名 ' + path)
    project.libraries.add(path)
    project.virtualSources.set(path, ts.createSourceFile(path, code, ts.ScriptTarget.Latest, true))
  }
}
