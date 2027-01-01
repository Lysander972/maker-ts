import { Dict, Option } from 'static-oop-for-aot'
import { SourceMap, type SourceMapPayload, type SourceMapping } from 'node:module'
import { basename, dirname, relative, resolve } from 'node:path'
import ts from 'typescript'
import { z } from 'zod'
import * as lua from 'typescript-to-lua'
import { LuaProject } from './LuaProject.ts'

/**
 * @need implementation: impl-lua-stack
 */
export class LuaStack implements lua.Plugin {
  public static readonly module: string = '__maker_stack'
  private static readonly sourceMap: z.ZodType<Omit<SourceMapPayload, 'sourcesContent'>> =
    z.looseObject({
      version: z.number(),
      file: z.string(),
      sourceRoot: z.string(),
      sources: z.array(z.string()),
      names: z.array(z.string()),
      mappings: z.string(),
    })
  private readonly root: string
  public readonly path: string

  public constructor(root: string, scripts: string) {
    this.root = root
    this.path = resolve(scripts, LuaStack.module + '.lua')
  }

  // Lua 尾调用会丢失当前帧。values 透传多返回值及其中的 nil。
  private static preserveReturn(statement: lua.ReturnStatement): void {
    const call: Option<lua.Expression> = Option.fromUndefined(statement.expressions[0])
    if (
      statement.expressions.length !== 1 ||
      call.isNone() ||
      Option.fromUndefined(call.value.line).isNone() ||
      (!lua.isCallExpression(call.value) && !lua.isMethodCallExpression(call.value))
    )
      return
    const values: lua.TableIndexExpression = lua.createTableIndexExpression(
      lua.createIdentifier('____makerStack'),
      lua.createStringLiteral('values'),
    )
    statement.expressions.splice(0, 1, lua.createCallExpression(values, [call.value]))
  }

  public readonly visitors: lua.Visitors = {
    ...Dict.fromEntries([
      [
        ts.SyntaxKind.ReturnStatement,
        (node: ts.ReturnStatement, context: lua.TransformationContext): lua.Statement[] => {
          const statements: lua.Statement[] = context.superTransformStatements(node)
          if (basename(context.sourceFile.fileName) !== LuaStack.module + '.ts')
            for (const statement of statements)
              if (lua.isReturnStatement(statement)) LuaStack.preserveReturn(statement)
          return statements
        },
      ],
    ]),
    ...Dict.fromEntries([
      [
        ts.SyntaxKind.ArrowFunction,
        (node: ts.ArrowFunction, context: lua.TransformationContext): lua.Expression => {
          const arrow: lua.Expression = context.superTransformExpression(node)
          // 表达式形式的箭头函数由 TSTL 直接合成 return，不经过返回语句访问器。
          if (
            !ts.isBlock(node.body) &&
            lua.isFunctionExpression(arrow) &&
            basename(context.sourceFile.fileName) !== LuaStack.module + '.ts'
          ) {
            for (const statement of arrow.body.statements)
              if (lua.isReturnStatement(statement)) LuaStack.preserveReturn(statement)
          }
          return arrow
        },
      ],
    ]),
    ...Dict.fromEntries([
      [
        ts.SyntaxKind.CallExpression,
        (node: ts.CallExpression, context: lua.TransformationContext): lua.Expression =>
          this.call(node, context),
      ],
    ]),
    ...Dict.fromEntries([
      [
        ts.SyntaxKind.SourceFile,
        (source: ts.SourceFile, context: lua.TransformationContext): lua.File => {
          const file: lua.File = LuaProject.transformFile(source, context)
          for (const statement of file.statements) {
            if (!lua.isAssignmentStatement(statement)) continue
            const target: Option<lua.AssignmentLeftHandSideExpression> = Option.fromUndefined(
              statement.left[0],
            )
            const value: Option<lua.Expression> = Option.fromUndefined(statement.right[0])
            if (
              target.isNone() ||
              !lua.isIdentifier(target.value) ||
              target.value.text !== 'Start' ||
              value.isNone() ||
              !lua.isFunctionExpression(value.value)
            )
              continue
            const callback: lua.FunctionExpression = lua.createFunctionExpression(value.value.body)
            const run: lua.TableIndexExpression = lua.createTableIndexExpression(
              lua.createIdentifier('____makerStack'),
              lua.createStringLiteral('run'),
            )
            value.value.body = lua.createBlock([
              lua.createReturnStatement([lua.createCallExpression(run, [callback])]),
            ])
          }
          return file
        },
      ],
    ]),
  }

  private call(node: ts.CallExpression, context: lua.TransformationContext): lua.Expression {
    const value: lua.Expression = context.superTransformExpression(node)
    if (!lua.isCallExpression(value) && !lua.isMethodCallExpression(value)) return value
    const declaration: Option<NonNullable<ts.Signature['declaration']>> = Option.fromUndefined(
      context.checker.getResolvedSignature(node),
    ).flatMap((signature: ts.Signature): Option<NonNullable<ts.Signature['declaration']>> =>
      Option.fromUndefined(signature.declaration),
    )
    if (declaration.isNone() || !this.boundary(declaration.value, node, context.checker))
      return value
    const offset: number = value.params.length - node.arguments.length
    for (const [i, argument] of node.arguments.entries()) {
      const original: Option<lua.Expression> = Option.fromUndefined(value.params[i + offset])
      if (original.isNone()) continue
      const type: ts.Type = context.checker.getTypeAtLocation(argument).getNonNullableType()
      // TSX 页面在 Lua 中是路径，LoadJSON 的第二个参数才是事件处理器表。
      if (
        ts.isMethodDeclaration(declaration.value) &&
        declaration.value.name.getText() === 'LoadJSON' &&
        i === 0
      )
        continue
      if (
        ts.isMethodSignature(declaration.value) &&
        declaration.value.name.getText() === 'assign' &&
        i === 0
      )
        continue
      value.params[i + offset] = this.argument(original.value, type, argument, context.checker)
    }
    return value
  }

  private argument(
    value: lua.Expression,
    type: ts.Type,
    argument: ts.Expression,
    checker: ts.TypeChecker,
  ): lua.Expression {
    if (type.getCallSignatures().length > 0) return this.guard(value)
    if ((type.flags & ts.TypeFlags.Object) === 0) return value
    const names: string[] = []
    for (const field of type.getProperties()) {
      if (!LuaStack.callbackField(field)) continue
      if (
        checker.getTypeOfSymbolAtLocation(field, argument).getNonNullableType().getCallSignatures()
          .length > 0
      )
        names.push(field.name)
    }
    if (lua.isTableExpression(value)) {
      for (const field of value.fields) {
        const key: Option<lua.Expression> = Option.fromUndefined(field.key)
        if (key.isSome() && lua.isStringLiteral(key.value) && names.includes(key.value.value))
          field.value = this.guard(field.value)
      }
      return value
    }
    if (names.length === 0) return value
    const handlers: lua.TableIndexExpression = lua.createTableIndexExpression(
      lua.createIdentifier('____makerStack'),
      lua.createStringLiteral('handlers'),
    )
    return lua.createCallExpression(handlers, [
      value,
      ...names.map((name: string): lua.StringLiteral => lua.createStringLiteral(name)),
    ])
  }

  private static callbackField(field: ts.Symbol): boolean {
    const declarations: Option<readonly ts.Declaration[]> = Option.fromUndefined(
      field.getDeclarations(),
    )
    // Omit 会把继承的方法标为属性。按声明排除引擎方法，避免将原生实例复制成回调表。
    if (declarations.isSome() && declarations.value.some(ts.isMethodSignature)) return false
    if ((field.flags & ts.SymbolFlags.Property) !== 0) return true
    return (
      declarations.isSome() &&
      declarations.value.some(
        (item: ts.Declaration): boolean =>
          ts.isMethodDeclaration(item) && ts.isObjectLiteralExpression(item.parent),
      )
    )
  }

  private boundary(
    method: ts.Declaration,
    node: ts.CallExpression,
    checker: ts.TypeChecker,
  ): boolean {
    const source: ts.SourceFile = method.getSourceFile()
    if (!source.isDeclarationFile) return false
    if (basename(source.fileName) === 'maker-ui.d.ts') return true
    if (
      ts.isMethodSignature(method) &&
      ts.isInterfaceDeclaration(method.parent) &&
      method.parent.name.text === 'ObjectConstructor' &&
      method.name.getText() === 'assign'
    ) {
      const target: Option<ts.Expression> = Option.fromUndefined(node.arguments[0])
      return (
        target.isSome() &&
        Option.fromUndefined(
          checker.getTypeAtLocation(target.value).getProperty('__makerWidgetProps'),
        ).isSome()
      )
    }
    return source.statements.some(
      (s: ts.Statement): boolean => ts.isModuleDeclaration(s) && s.name.text === 'maker/internal',
    )
  }

  private guard(callback: lua.Expression): lua.CallExpression {
    const guard: lua.TableIndexExpression = lua.createTableIndexExpression(
      lua.createIdentifier('____makerStack'),
      lua.createStringLiteral('guard'),
    )
    return lua.createCallExpression(guard, [callback])
  }

  public readonly beforeEmit = (
    ...[, , , files]: Parameters<NonNullable<lua.Plugin['beforeEmit']>>
  ): void => {
    for (const file of files) {
      if (resolve(file.outputPath) === this.path) continue
      const raw: Option<string> = Option.fromUndefined(file.sourceMap)
      if (raw.isNone()) continue
      const payload: Omit<SourceMapPayload, 'sourcesContent'> = LuaStack.sourceMap.parse(
        JSON.parse(raw.value),
      )
      // TSTL 输出源码路径，Node 的 SourceMapPayload 还要求提供内嵌源码列表。
      file.code = this.mappedCode(file, new SourceMap({ sourcesContent: [], ...payload }))
      payload.mappings = ';' + payload.mappings
      file.sourceMap = JSON.stringify(payload)
    }
  }

  private mappedCode(file: lua.EmitFile, map: SourceMap): string {
    const directory: string = dirname(file.outputPath)
    const key: string = relative(dirname(this.path), file.outputPath).replaceAll('\\', '/')
    const entries: string[] = []
    for (const [index, line] of file.code.split('\n').entries()) {
      const location: Option<string> = this.lineLocation(map, index, line, directory)
      if (location.isSome())
        entries.push('[' + String(index + 2) + ']=' + JSON.stringify(location.value))
    }
    return (
      'local ____makerStack = require("' +
      LuaStack.module +
      '").RuntimeStack; ____makerStack.register(' +
      JSON.stringify(key) +
      ', {' +
      entries.join(',') +
      '}); return ____makerStack.run(function()\n' +
      file.code +
      '\nend)\n'
    )
  }

  // findEntry 在没有映射时返回空对象。只接受当前 Lua 行上第一个有原文坐标的条目。
  private lineLocation(
    map: SourceMap,
    index: number,
    line: string,
    directory: string,
  ): Option<string> {
    for (
      let column: number = line.length - line.trimStart().length;
      column <= line.length;
      column += 1
    ) {
      const entry: Partial<SourceMapping> = map.findEntry(index, column)
      const generated: Option<number> = Option.fromUndefined(entry.generatedLine)
      if (generated.isNone() || generated.value !== index) continue
      const source: Option<string> = Option.fromUndefined(entry.originalSource)
      const row: Option<number> = Option.fromUndefined(entry.originalLine)
      const offset: Option<number> = Option.fromUndefined(entry.originalColumn)
      if (source.isSome() && row.isSome() && offset.isSome()) {
        const path: string = relative(this.root, resolve(directory, source.value)).replaceAll(
          '\\',
          '/',
        )
        return Option.Some(path + ':' + String(row.value + 1) + ':' + String(offset.value + 1))
      }
    }
    return Option.None()
  }
}
