import { Option, Predicate } from 'effect'
import { StaticDispatch } from 'static-oop-for-aot'
import ts from 'typescript'
import * as lua from 'typescript-to-lua'

/**
 * @need implementation: impl-typescript-lua-translation
 */
export class LuaDispatch implements lua.Plugin {
  private readonly checker: ts.TypeChecker

  public constructor(checker: ts.TypeChecker) {
    this.checker = checker
  }

  public static diagnostics(
    program: ts.Program,
    scripts: readonly ts.SourceFile[],
  ): ts.Diagnostic[] {
    const errors: ts.Diagnostic[] = []
    const checker: () => ts.TypeChecker = (): ts.TypeChecker => program.getTypeChecker()
    const visit: (node: ts.Node) => void = (node: ts.Node): void => {
      if (StaticDispatch.violates(node, checker))
        errors.push({
          category: ts.DiagnosticCategory.Error,
          code: 9006,
          source: StaticDispatch.rule,
          file: node.getSourceFile(),
          start: node.getStart(),
          length: node.getWidth(),
          messageText: StaticDispatch.rule + ' ' + StaticDispatch.message,
        })
      ts.forEachChild(node, visit)
    }
    for (const script of scripts) visit(script)
    return errors
  }

  public readonly visitors: lua.Visitors = Object.fromEntries([
    [
      ts.SyntaxKind.ClassDeclaration,
      (node: ts.ClassDeclaration, context: lua.TransformationContext): lua.Statement[] => {
        const statements: lua.Statement[] = context.superTransformStatements(node)
        for (const [index, statement] of statements.entries()) {
          if (!lua.isExpressionStatement(statement)) continue
          const call: lua.Expression = statement.expression
          if (
            lua.isCallExpression(call) &&
            lua.isIdentifier(call.expression) &&
            call.expression.text === '__TS__ClassExtends'
          ) {
            statements.splice(index + 1, 0, ...this.inherit(node, context, call))
            break
          }
        }
        return statements
      },
    ],
  ])

  private inherit(
    node: ts.ClassDeclaration,
    context: lua.TransformationContext,
    call: lua.CallExpression,
  ): lua.Statement[] {
    const target: lua.Expression = Option.getOrThrow(Option.fromUndefinedOr(call.params[0]))
    const base: lua.Expression = Option.getOrThrow(Option.fromUndefinedOr(call.params[1]))
    const slot: (owner: lua.Expression, key: lua.Expression) => lua.TableIndexExpression = (
      owner: lua.Expression,
      key: lua.Expression,
    ): lua.TableIndexExpression =>
      lua.createTableIndexExpression(
        lua.createTableIndexExpression(owner, lua.createStringLiteral('prototype')),
        key,
      )
    const keys: lua.Expression[] = []
    // TSTL 仅在有显式构造器或实例字段初始化时为派生类生成构造器。
    if (
      !node.members.some(
        (member: ts.ClassElement): boolean =>
          (ts.isConstructorDeclaration(member) && Predicate.isNotUndefined(member.body)) ||
          (ts.isPropertyDeclaration(member) &&
            Predicate.isNotUndefined(member.initializer) &&
            (ts.getCombinedModifierFlags(member) & ts.ModifierFlags.Static) === 0),
      )
    )
      keys.push(lua.createStringLiteral('____constructor'))
    // 实例类型已按重写关系合并同名成员。跳过字段、访问器、抽象声明和运行库元方法。
    for (const symbol of this.checker.getTypeAtLocation(node).getProperties()) {
      const method: Option.Option<ts.Declaration> = Option.fromUndefinedOr(
        symbol.declarations?.find(
          (member: ts.Declaration): boolean =>
            ts.isMethodDeclaration(member) && Predicate.isNotUndefined(member.body),
        ),
      )
      if (
        Option.isSome(method) &&
        ts.isMethodDeclaration(method.value) &&
        method.value.parent !== ts.getOriginalNode(node)
      )
        keys.push(...this.methodKey(method.value.name, context))
    }
    return keys.map((key: lua.Expression): lua.Statement =>
      lua.createAssignmentStatement(slot(target, key), slot(base, key), node),
    )
  }

  private methodKey(name: ts.PropertyName, context: lua.TransformationContext): lua.Expression[] {
    if (ts.isIdentifier(name) || ts.isStringLiteral(name))
      return name.text === 'toString' || name.text.startsWith('__')
        ? []
        : [lua.createStringLiteral(name.text)]
    if (
      ts.isComputedPropertyName(name) &&
      ts.isPropertyAccessExpression(name.expression) &&
      ts.isIdentifier(name.expression.expression) &&
      name.expression.expression.text === 'Symbol'
    )
      return [context.transformExpression(name.expression)]
    return []
  }

  public static library(source: string): string {
    if (!source.includes('local function __TS__InstanceOf(')) return source
    const signature: string = 'local function __TS__ClassExtends(target, base)'
    const derived: boolean = source.includes(signature)
    const library: string = source
      .replace(
        `    if classTbl[Symbol.hasInstance] ~= nil then
        return not not classTbl[Symbol.hasInstance](classTbl, obj)
    end
`,
        '',
      )
      .replace(
        `        while luaClass ~= nil do
            if luaClass == classTbl then
                return true
            end
            luaClass = luaClass.____super
        end`,
        derived
          ? `        if luaClass == classTbl then return true end
        local bases = ____ancestors[luaClass]
        return bases ~= nil and bases[classTbl] == true`
          : '        return luaClass == classTbl',
      )
    if (!derived) return library
    return (
      '---@type table<table, table<table, boolean>|nil>\nlocal ____ancestors = setmetatable({}, {__mode = "k"})\n' +
      library.replace(
        signature,
        signature +
          `
    local bases = {[base] = true}
    local inherited = ____ancestors[base]
    if inherited then
        for ancestor in next, inherited do bases[ancestor] = true end
    end
    ____ancestors[target] = bases`,
      )
    )
  }
}
