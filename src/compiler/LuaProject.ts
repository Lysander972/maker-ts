import { transformExpressionList } from 'typescript-to-lua/dist/transformation/visitors/expression-list.js'
import { Dict, Option } from 'static-oop-for-aot'
import { GameLibraries } from './GameLibraries.ts'
import assert from 'node:assert/strict'
import {
  ContextType,
  getFunctionContextType,
} from 'typescript-to-lua/dist/transformation/utils/function-context.js'
import { basename, resolve } from 'node:path'
import ts from 'typescript'
import * as lua from 'typescript-to-lua'
import type { AuthorProject } from './AuthorProject.ts'
import type { StaticResources } from './StaticResources.ts'

/**
 * @need implementation: impl-runtime-pointer-handlers
 * @need implementation: impl-standard-tstl
 * @need implementation: impl-typescript-lua-translation
 */
export class LuaProject implements lua.Plugin {
  public static transformFile(source: ts.SourceFile, context: lua.TransformationContext): lua.File {
    const file: Option<lua.File> = Option.fromUndefined(
      context.superTransformNode(source).find(lua.isFile),
    )
    assert.ok(file.isSome())
    return file.value
  }
  private readonly host: ts.ModuleResolutionHost
  private readonly project: AuthorProject
  private readonly resources: StaticResources
  public constructor(project: AuthorProject, resources: StaticResources, host: ts.CompilerHost) {
    this.project = project
    this.resources = resources
    this.host = { ...host, useCaseSensitiveFileNames: host.useCaseSensitiveFileNames() }
  }

  public readonly moduleResolution = (
    name: string,
    file: string,
    options: lua.CompilerOptions,
  ): ReturnType<NonNullable<lua.Plugin['moduleResolution']>> => {
    if (GameLibraries.names.has(name)) return GameLibraries.path(this.project, name)
    const resolved: Option<ts.ResolvedModuleFull> = Option.fromUndefined(
      ts.resolveModuleName(name, file, options, this.host).resolvedModule,
    )
    if (resolved.isSome() && resolved.value.extension === '.ts')
      return resolved.value.resolvedFileName
    return undefined
  }

  public readonly visitors: lua.Visitors = {
    ...Dict.fromEntries([
      [
        ts.SyntaxKind.ClassDeclaration,
        (node: ts.ClassDeclaration, context: lua.TransformationContext): lua.Statement[] =>
          this.resources.catalog.erased.has(node) ? [] : context.superTransformStatements(node),
      ],
    ]),
    ...Dict.fromEntries([
      [
        ts.SyntaxKind.VariableStatement,
        (node: ts.VariableStatement, context: lua.TransformationContext): lua.Statement[] =>
          this.resources.catalog.erased.has(node) ? [] : context.superTransformStatements(node),
      ],
    ]),
    // 先让内层访问器处理原调用的参数，再为页面加载结果添加 assert。
    ...Dict.fromEntries([
      [ts.SyntaxKind.CallExpression, { priority: 1, transform: this.call.bind(this) }],
    ]),
    ...Dict.fromEntries([
      [
        ts.SyntaxKind.PropertyAccessExpression,
        (node: ts.PropertyAccessExpression, context: lua.TransformationContext): lua.Expression => {
          const path: Option<string> = this.resources.reference(node)
          return path.isSome()
            ? lua.createStringLiteral(path.value, node)
            : context.superTransformExpression(node)
        },
      ],
    ]),
    ...Dict.fromEntries([
      [
        ts.SyntaxKind.SourceFile,
        (file: ts.SourceFile, context: lua.TransformationContext): lua.File =>
          this.entry(file, context),
      ],
    ]),
    ...Dict.fromEntries([
      [
        ts.SyntaxKind.ImportDeclaration,
        (statement: ts.ImportDeclaration, context: lua.TransformationContext): lua.Statement[] =>
          this.importBindings(statement, context),
      ],
    ]),
  }

  // TS 允许把无 this 声明的独立函数赋给 this: void，TSTL 仍按原函数的上下文生成参数。
  private checkHandler(
    context: lua.TransformationContext,
    site: ts.Expression,
    name: string,
    type: ts.Type,
  ): void {
    const handler: ts.Type = type.getNonNullableType()
    if (
      (handler.flags & ts.TypeFlags.Never) !== 0 ||
      getFunctionContextType(context, handler) === ContextType.Void
    )
      return
    context.diagnostics.push({
      category: ts.DiagnosticCategory.Error,
      code: 9007,
      file: site.getSourceFile(),
      start: site.getStart(),
      length: site.getWidth(),
      messageText: name + ' 回调按点号调用，请为处理器声明 this: void 或使用对应的事件类型',
    })
  }

  private checkEventFields(
    context: lua.TransformationContext,
    source: ts.Expression,
    events: ts.Type,
  ): void {
    const type: ts.Type = context.checker.getTypeAtLocation(source)
    for (const part of type.isUnion() ? type.types : [type]) {
      for (const field of part.getProperties()) {
        if (Option.fromUndefined(events.getProperty(field.name)).isSome())
          this.checkHandler(
            context,
            source,
            field.name,
            context.checker.getTypeOfSymbolAtLocation(field, source),
          )
      }
    }
  }

  // Object.assign 也能匹配标准库的泛型重载，按目标类型检查所有源对象。
  private isWidgetAssign(
    context: lua.TransformationContext,
    method: ts.MethodSignature,
    target: ts.Expression,
  ): boolean {
    return (
      ts.isInterfaceDeclaration(method.parent) &&
      method.parent.name.text === 'ObjectConstructor' &&
      Option.fromUndefined(
        context.checker.getTypeAtLocation(target).getProperty('__makerWidgetProps'),
      )
        .flatMap((symbol: ts.Symbol): Option<readonly ts.Declaration[]> =>
          Option.fromUndefined(symbol.declarations),
        )
        .mapOr(false, (decls: readonly ts.Declaration[]): boolean =>
          decls.some(
            (d: ts.Declaration): boolean =>
              basename(d.getSourceFile().fileName) === 'maker-ui.d.ts',
          ),
        )
    )
  }

  private checkWidgetEvents(
    context: lua.TransformationContext,
    node: ts.CallExpression,
    identifier: ts.PropertyName,
  ): void {
    if (!ts.isIdentifier(identifier)) return
    const method: ts.Node = identifier.parent
    const name: string = identifier.text
    const first: Option<ts.Expression> = Option.fromUndefined(node.arguments[0])
    if (first.isNone()) return
    if (name === 'assign') {
      if (!ts.isMethodSignature(method) || !this.isWidgetAssign(context, method, first.value))
        return
    } else if (basename(method.getSourceFile().fileName) !== 'maker-ui.d.ts') return
    if (name === 'OnEvent' || name === 'OffEvent') {
      const callback: Option<ts.Expression> = Option.fromUndefined(node.arguments[1])
      if (callback.isSome())
        this.checkHandler(
          context,
          callback.value,
          first.value.getText(),
          context.checker.getTypeAtLocation(callback.value),
        )
      return
    }
    if (!['assign', 'Panel', 'Button', 'Label', 'SetStyle'].includes(name)) return
    const eventSymbol: Option<ts.Symbol> = Option.fromUndefined(
      context.checker.resolveName('MakerWidgetEvents', method, ts.SymbolFlags.Type, false),
    )
    assert.ok(eventSymbol.isSome())
    const events: ts.Type = context.checker.getDeclaredTypeOfSymbol(eventSymbol.value)
    for (const source of name === 'assign' ? node.arguments.slice(1) : [first.value])
      this.checkEventFields(context, source, events)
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
    if (this.resources.catalog.settings.enabled)
      return lua.createCallExpression(lua.createIdentifier('_tr'), [source, ...args], node)
    if (args.length === 0) return source
    const keys: lua.Identifier[] = args.map((_: lua.Expression, i: number): lua.Identifier =>
      lua.createIdentifier('arg' + String(i)),
    )
    const values: lua.Expression[] = []
    let offset: number = 0
    const marker: RegExp = new RegExp('\\{(\\d+)\\}', 'g')
    text.replace(marker, (token: string, slot: string, at: number): string => {
      const index: number = Number(slot)
      const key: Option<lua.Identifier> = Option.fromUndefined(keys[index])
      assert.ok(key.isSome())
      values.push(
        lua.createStringLiteral(text.slice(offset, at)),
        lua.createCallExpression(lua.createIdentifier('tostring'), [key.value]),
      )
      offset = at + token.length
      return token
    })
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
    const message: Option<string> = Option.fromUndefined(this.resources.catalog.messages.get(node))
    if (message.isSome()) return this.translate(node, context, message.value)
    const expression: lua.Expression = context.superTransformExpression(node)
    const declaration: Option<NonNullable<ts.Signature['declaration']>> = Option.fromUndefined(
      context.checker.getResolvedSignature(node),
    ).flatMap((signature: ts.Signature): Option<NonNullable<ts.Signature['declaration']>> =>
      Option.fromUndefined(signature.declaration),
    )
    if (declaration.isNone()) return expression
    const method: NonNullable<ts.Signature['declaration']> = declaration.value
    if (ts.isMethodSignature(method) || ts.isMethodDeclaration(method))
      this.checkWidgetEvents(context, node, method.name)
    if (
      ts.isMethodDeclaration(method) &&
      ts.isIdentifier(method.name) &&
      method.name.text === 'LoadJSON' &&
      basename(method.getSourceFile().fileName) === 'maker-ui.d.ts' &&
      ts.isClassDeclaration(method.parent) &&
      Option.fromUndefined(method.parent.name).mapOr(
        false,
        (name: ts.Identifier): boolean => name.text === 'UI',
      )
    ) {
      const handlers: Option<ts.Expression> = Option.fromUndefined(node.arguments[1])
      if (handlers.isSome()) {
        const type: Option<ts.Type> = Option.fromUndefined(
          context.checker.getContextualType(handlers.value),
        )
        assert.ok(type.isSome())
        this.checkEventFields(context, handlers.value, type.value)
      }
      // 页面实例是 TS 的必需返回值。Lua 加载失败时直接将第二个返回值传给 assert。
      return lua.createCallExpression(lua.createIdentifier('assert'), [expression], node)
    }
    return expression
  }

  /**
   * @need implementation: impl-author-flow
   */
  private entry(source: ts.SourceFile, context: lua.TransformationContext): lua.File {
    const file: lua.File = LuaProject.transformFile(source, context)
    const path: string = resolve(source.fileName)
    const matches = (key: string): boolean =>
      this.project.scenario === '' &&
      Option.fromUndefined(this.resources.configuration.entries.get(key)).mapOr(
        false,
        (entry: string): boolean => resolve(this.project.root, entry) === path,
      )
    const server: boolean = matches('entry@server')
    const client: boolean = matches('entry@client') || matches('entry')
    if (this.project.scenario === '' ? !server && !client : path !== this.project.entry) return file
    // 在打印前加入注册代码，让源码映射包含入口脚本的实际行偏移。
    if (!server || client) file.trivia = this.resources.registrations() + file.trivia
    const game: boolean = source.statements.some(
      (item: ts.Statement): boolean =>
        ts.isClassDeclaration(item) &&
        Option.fromUndefined(item.name).mapOr(
          false,
          (name: ts.Identifier): boolean => name.text === 'Game',
        ) &&
        (ts.getCombinedModifierFlags(item) & ts.ModifierFlags.Export) !== 0 &&
        item.members.some(
          (member: ts.ClassElement): boolean =>
            ts.isMethodDeclaration(member) &&
            member.name.getText() === 'start' &&
            (ts.getCombinedModifierFlags(member) & ts.ModifierFlags.Static) !== 0,
        ),
    )
    if (!game && (this.project.scenario !== '' || server || client))
      context.diagnostics.push({
        category: ts.DiagnosticCategory.Error,
        code: 9004,
        file: source,
        start: 0,
        length: 1,
        messageText:
          (this.project.scenario !== '' ? '验收' : '项目') +
          '入口需要导出 Game 类及静态 start 方法',
      })
    if (game) {
      const call: lua.MethodCallExpression = lua.createMethodCallExpression(
        lua.createIdentifier('Game'),
        lua.createIdentifier('start'),
        [],
      )
      const start: lua.FunctionExpression = lua.createFunctionExpression(
        lua.createBlock([lua.createExpressionStatement(call)]),
      )
      start.flags = lua.NodeFlags.Declaration
      file.statements.splice(
        file.statements.length - 1,
        0,
        lua.createAssignmentStatement(lua.createIdentifier('Start'), start),
      )
    }
    return file
  }
  private importBindings(
    statement: ts.ImportDeclaration,
    context: lua.TransformationContext,
  ): lua.Statement[] {
    const clause: Option<ts.ImportClause> = Option.fromUndefined(statement.importClause)
    if (
      clause.isSome() &&
      Option.fromUndefined(clause.value.phaseModifier).mapOr(
        false,
        (modifier: ts.ImportPhaseModifierSyntaxKind): boolean =>
          modifier === ts.SyntaxKind.TypeKeyword,
      )
    )
      return []
    if (
      ts.isStringLiteral(statement.moduleSpecifier) &&
      statement.moduleSpecifier.text === 'maker/assets' &&
      clause.isSome()
    )
      return []
    if (
      ts.isStringLiteral(statement.moduleSpecifier) &&
      statement.moduleSpecifier.text === 'maker/ui' &&
      clause.isSome()
    ) {
      const library: lua.CallExpression = lua.createCallExpression(
        lua.createIdentifier('require'),
        [lua.createStringLiteral('urhox-libs/UI')],
      )
      return this.libraryBindings(clause.value, context, library, 'UI')
    }
    const module: Option<ts.Declaration> = Option.fromUndefined(
      context.checker.getSymbolAtLocation(statement.moduleSpecifier),
    ).flatMap((symbol: ts.Symbol): Option<ts.Declaration> =>
      Option.fromUndefined(symbol.valueDeclaration),
    )
    if (
      module.isSome() &&
      ts.isSourceFile(module.value) &&
      this.resources.catalog.isData(module.value)
    )
      return []
    const bindings: Option<ts.NamedImportBindings> = Option.fromUndefined(
      statement.importClause,
    ).flatMap((clause: ts.ImportClause): Option<ts.NamedImportBindings> =>
      Option.fromUndefined(clause.namedBindings),
    )
    if (
      ts.isStringLiteral(statement.moduleSpecifier) &&
      statement.moduleSpecifier.text === 'maker/internal' &&
      bindings.isSome()
    )
      return this.moduleBindings(bindings.value, context, lua.createIdentifier('_G'))
    if (
      module.isNone() ||
      !ts.isSourceFile(module.value) ||
      !module.value.fileName.endsWith('.tsx')
    )
      return context.superTransformStatements(statement)
    return this.pageBindings(
      statement,
      context,
      bindings,
      this.project.uiResource(module.value.fileName),
    )
  }
  private pageBindings(
    statement: ts.ImportDeclaration,
    context: lua.TransformationContext,
    bindings: Option<ts.NamedImportBindings>,
    resource: string,
  ): lua.Statement[] {
    const path: lua.StringLiteral = lua.createStringLiteral(resource)
    const name: Option<ts.Identifier> = Option.fromUndefined(statement.importClause).flatMap(
      (clause: ts.ImportClause): Option<ts.Identifier> => Option.fromUndefined(clause.name),
    )
    if (name.isSome()) return this.localBinding(context, name.value, path)
    if (bindings.isNone()) return []
    if (ts.isNamespaceImport(bindings.value))
      return this.localBinding(
        context,
        bindings.value.name,
        lua.createTableExpression([
          lua.createTableFieldExpression(path, lua.createStringLiteral('default')),
        ]),
      )
    return bindings.value.elements.flatMap((entry: ts.ImportSpecifier): lua.Statement[] =>
      entry.isTypeOnly ? [] : this.localBinding(context, entry.name, path),
    )
  }
  private libraryBindings(
    clause: ts.ImportClause,
    context: lua.TransformationContext,
    table: lua.Expression,
    key: string,
  ): lua.Statement[] {
    const namesOption: Option<ts.NamedImportBindings> = Option.fromUndefined(clause.namedBindings)
    assert.ok(namesOption.isSome())
    const names: ts.NamedImportBindings = namesOption.value
    if (ts.isNamespaceImport(names))
      return this.localBinding(
        context,
        names.name,
        lua.createTableExpression([
          lua.createTableFieldExpression(table, lua.createStringLiteral(key)),
        ]),
      )
    return names.elements.flatMap((entry: ts.ImportSpecifier): lua.Statement[] => {
      return entry.isTypeOnly ? [] : this.localBinding(context, entry.name, table)
    })
  }
  private moduleBindings(
    names: ts.NamedImportBindings,
    context: lua.TransformationContext,
    globals: lua.Expression,
  ): lua.Statement[] {
    if (ts.isNamespaceImport(names)) return this.localBinding(context, names.name, globals)
    return names.elements.flatMap((entry: ts.ImportSpecifier): lua.Statement[] => {
      if (entry.isTypeOnly || !context.resolver.isReferencedAliasDeclaration(entry)) return []
      const key: string = Option.fromUndefined(entry.propertyName).match({
        None: (): string => entry.name.text,
        Some: (property: ts.ModuleExportName): string => property.text,
      })
      return this.localBinding(
        context,
        entry.name,
        lua.createTableIndexExpression(globals, lua.createStringLiteral(key)),
      )
    })
  }
  private localBinding(
    context: lua.TransformationContext,
    name: ts.Identifier,
    value: lua.Expression,
  ): lua.Statement[] {
    const local: lua.Expression = context.transformExpression(name)
    return lua.isIdentifier(local)
      ? [lua.createVariableDeclarationStatement(local, value, name)]
      : []
  }
}
