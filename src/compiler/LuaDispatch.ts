import { Dict, Option, DispatchPlan, StaticDispatch } from 'static-oop-for-aot'
import assert from 'node:assert/strict'
import ts from 'typescript'
import * as lua from 'typescript-to-lua'
import { LuaClassRanges } from './LuaClassRanges.ts'

/**
 * @need implementation: impl-typescript-lua-translation
 * @need implementation: impl-static-dispatch-optimization
 * @need implementation: impl-aot-class-calls
 */
export class LuaDispatch implements lua.Plugin {
  private readonly plan: DispatchPlan
  public readonly ranges: LuaClassRanges
  private readonly checker: ts.TypeChecker

  public constructor(checker: ts.TypeChecker, scripts: readonly ts.SourceFile[]) {
    this.checker = checker
    this.plan = new DispatchPlan(checker, scripts)
    this.ranges = new LuaClassRanges(checker, scripts)
  }

  public static diagnostics(
    program: ts.Program,
    scripts: readonly ts.SourceFile[],
  ): ts.Diagnostic[] {
    const errors: ts.Diagnostic[] = []
    const checker = (): ts.TypeChecker => program.getTypeChecker()
    const visit = (node: ts.Node): void => {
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

  public readonly visitors: lua.Visitors = {
    ...Dict.fromEntries([
      [
        ts.SyntaxKind.ClassDeclaration,
        (node: ts.ClassDeclaration, context: lua.TransformationContext): lua.Statement[] => {
          const statements: lua.Statement[] = context.superTransformStatements(node)
          this.ranges.encode(node, statements)
          // 中间类保留 TSTL 的原型链和本类实现。只有可构造或对外可见的类需要展开继承成员。
          if (this.plan.isIntermediate(node)) return statements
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
    ]),
    ...Dict.fromEntries([
      [
        ts.SyntaxKind.BinaryExpression,
        (node: ts.BinaryExpression, context: lua.TransformationContext): lua.Expression =>
          this.ranges.specialize(node, context.superTransformExpression(node), context.checker),
      ],
    ]),
  }

  /**
   * @fallback 没有声明节点的属性不提供方法实现，按空集合查找。
   */
  private inherit(
    node: ts.ClassDeclaration,
    context: lua.TransformationContext,
    call: lua.CallExpression,
  ): lua.Statement[] {
    const targetOption: Option<lua.Expression> = Option.fromUndefined(call.params[0])
    assert.ok(targetOption.isSome())
    const target: lua.Expression = targetOption.value
    const baseOption: Option<lua.Expression> = Option.fromUndefined(call.params[1])
    assert.ok(baseOption.isSome())
    const base: lua.Expression = baseOption.value
    const slot = (owner: lua.Expression, key: lua.Expression): lua.TableIndexExpression =>
      lua.createTableIndexExpression(
        lua.createTableIndexExpression(owner, lua.createStringLiteral('prototype')),
        key,
      )
    const keys: lua.Expression[] = []
    // TSTL 仅在有显式构造器或实例字段初始化时为派生类生成构造器。
    if (
      !node.members.some(
        (member: ts.ClassElement): boolean =>
          (ts.isConstructorDeclaration(member) && Option.fromUndefined(member.body).isSome()) ||
          (ts.isPropertyDeclaration(member) &&
            Option.fromUndefined(member.initializer).isSome() &&
            (ts.getCombinedModifierFlags(member) & ts.ModifierFlags.Static) === 0),
      )
    )
      keys.push(lua.createStringLiteral('____constructor'))
    // 实例类型已按重写关系合并同名成员。跳过字段、访问器、抽象声明和运行库元方法。
    for (const symbol of this.checker.getTypeAtLocation(node).getProperties()) {
      const declarations: readonly ts.Declaration[] = Option.fromUndefined(
        symbol.declarations,
      ).getOr([])
      const method: Option<ts.Declaration> = Option.fromUndefined(
        declarations.find(
          (member: ts.Declaration): boolean =>
            ts.isMethodDeclaration(member) && Option.fromUndefined(member.body).isSome(),
        ),
      )
      if (
        method.isSome() &&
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
}
