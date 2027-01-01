import { Dict, Option } from 'static-oop-for-aot'
import assert from 'node:assert/strict'
import ts from 'typescript'
import * as lua from 'typescript-to-lua'
import {
  ContextType,
  getFunctionContextType,
} from 'typescript-to-lua/dist/transformation/utils/function-context.js'

import { basename, resolve } from 'node:path'
import { LuaProject } from './LuaProject.ts'
import type { AuthorProject } from './AuthorProject.ts'
/**
 * @need implementation: impl-typed-i18n
 * @need implementation: impl-tsx-ui-json-transpiler
 */
export class UiTsxPlugin implements lua.Plugin {
  private readonly project: AuthorProject
  private readonly modules: LuaProject
  private readonly components: ReadonlyMap<string, string>
  public constructor(
    project: AuthorProject,
    modules: LuaProject,
    components: ReadonlyMap<string, string>,
  ) {
    this.project = project
    this.modules = modules
    this.components = components
  }
  private register(file: lua.File): void {
    if (this.components.size === 0) return
    const loader: lua.Identifier = lua.createIdentifier('____loader')
    const statements: lua.Statement[] = [
      lua.createVariableDeclarationStatement(
        loader,
        lua.createCallExpression(lua.createIdentifier('require'), [
          lua.createStringLiteral('urhox-libs/UI/Core/UILoader'),
        ]),
      ),
    ]
    for (const [name, path] of this.components) {
      const register: lua.TableIndexExpression = lua.createTableIndexExpression(
        loader,
        lua.createStringLiteral('RegisterComponent'),
      )
      statements.push(
        lua.createExpressionStatement(
          lua.createCallExpression(register, [
            lua.createStringLiteral(name),
            lua.createStringLiteral(path),
          ]),
        ),
      )
    }
    file.statements.unshift(...statements)
  }
  public readonly visitors: lua.Visitors = {
    ...Dict.fromEntries([
      [
        ts.SyntaxKind.SourceFile,
        (source: ts.SourceFile, context: lua.TransformationContext): lua.File => {
          const file: lua.File = LuaProject.transformFile(source, context)
          if (this.modules.clientEntry(resolve(source.fileName))) this.register(file)
          return file
        },
      ],
    ]),
    // 先让内层访问器处理原调用的参数，再为页面加载结果添加 assert。
    ...Dict.fromEntries([
      [ts.SyntaxKind.CallExpression, { priority: 1, transform: this.call.bind(this) }],
    ]),

    ...Dict.fromEntries([
      [
        ts.SyntaxKind.ImportDeclaration,
        { priority: -1, transform: this.importBindings.bind(this) },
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

  private call(node: ts.CallExpression, context: lua.TransformationContext): lua.Expression {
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

  private importBindings(
    statement: ts.ImportDeclaration,
    context: lua.TransformationContext,
  ): lua.Statement[] {
    const clause: Option<ts.ImportClause> = Option.fromUndefined(statement.importClause)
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

    const module: Option<ts.SourceFile> = LuaProject.importSource(statement, context)
    const bindings: Option<ts.NamedImportBindings> = Option.fromUndefined(
      statement.importClause,
    ).flatMap((clause: ts.ImportClause): Option<ts.NamedImportBindings> =>
      Option.fromUndefined(clause.namedBindings),
    )

    if (module.isNone() || !module.value.fileName.endsWith('.tsx'))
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
    if (name.isSome()) return LuaProject.localBinding(context, name.value, path)
    if (bindings.isNone()) return []
    if (ts.isNamespaceImport(bindings.value))
      return LuaProject.localBinding(
        context,
        bindings.value.name,
        lua.createTableExpression([
          lua.createTableFieldExpression(path, lua.createStringLiteral('default')),
        ]),
      )
    return bindings.value.elements.flatMap((entry: ts.ImportSpecifier): lua.Statement[] =>
      entry.isTypeOnly ? [] : LuaProject.localBinding(context, entry.name, path),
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
      return LuaProject.localBinding(
        context,
        names.name,
        lua.createTableExpression([
          lua.createTableFieldExpression(table, lua.createStringLiteral(key)),
        ]),
      )
    return names.elements.flatMap((entry: ts.ImportSpecifier): lua.Statement[] => {
      return entry.isTypeOnly ? [] : LuaProject.localBinding(context, entry.name, table)
    })
  }
}
