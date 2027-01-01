import { Dict, Option } from 'static-oop-for-aot'
import { SourceMap, type SourceMapPayload } from 'node:module'
import { basename, dirname, relative, resolve } from 'node:path'
import ts from 'typescript'
import * as lua from 'typescript-to-lua'
import { LuaProject } from './LuaProject.ts'

/**
 * @need implementation: impl-lua-stack
 */
export class LuaStack {
  public static readonly module = '__maker_stack'
  private readonly root: string
  public readonly path: string

  public constructor(root: string, scripts: string) {
    this.root = root
    this.path = resolve(scripts, LuaStack.module + '.lua')
  }

  public readonly visitors: lua.Visitors = {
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
      context.checker.getResolvedSignature(node)?.declaration,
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
        ts.isMethodSignature(declaration.value) &&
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
    if (!(type.flags & ts.TypeFlags.Object)) return value
    const names: string[] = []
    for (const field of type.getProperties()) {
      // Omit 会把继承的方法标为属性。按声明排除引擎方法，避免将原生实例复制成回调表。
      if (field.declarations?.some(ts.isMethodSignature)) continue
      if (
        !(field.flags & ts.SymbolFlags.Property) &&
        !field.declarations?.some(
          (declaration: ts.Declaration): boolean =>
            ts.isMethodDeclaration(declaration) && ts.isObjectLiteralExpression(declaration.parent),
        )
      )
        continue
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
    for (const file of files) if (resolve(file.outputPath) !== this.path) this.addMap(file)
  }

  private addMap(file: lua.EmitFile): void {
    const raw: Option<string> = Option.fromUndefined(file.sourceMap)
    if (raw.isNone()) return
    const payload: SourceMapPayload = JSON.parse(raw.value)
    const map: SourceMap = new SourceMap(payload)
    const key: string = relative(dirname(this.path), file.outputPath).replaceAll('\\', '/')
    const entries: string[] = []
    for (const [index, line] of file.code.split('\n').entries()) {
      let column: number = line.length - line.trimStart().length
      let entry: ReturnType<SourceMap['findEntry']> = map.findEntry(index, column)
      while (
        (!('originalSource' in entry) || entry.generatedLine !== index) &&
        column < line.length
      ) {
        column += 1
        entry = map.findEntry(index, column)
      }
      if (!('originalSource' in entry) || entry.generatedLine !== index) continue
      const source: string = relative(
        this.root,
        resolve(dirname(file.outputPath), entry.originalSource),
      ).replaceAll('\\', '/')
      entries.push(
        '[' +
          String(index + 2) +
          ']=' +
          LuaStack.quote(
            source + ':' + String(entry.originalLine + 1) + ':' + String(entry.originalColumn + 1),
          ),
      )
    }
    file.code =
      'local ____makerStack = require("' +
      LuaStack.module +
      '"); ____makerStack.register(' +
      LuaStack.quote(key) +
      ', {' +
      entries.join(',') +
      '}); return ____makerStack.run(function()\n' +
      file.code +
      '\nend)\n'
    payload.mappings = ';' + payload.mappings
    file.sourceMap = JSON.stringify(payload)
  }

  private static quote(text: string): string {
    return JSON.stringify(text)
  }
}
