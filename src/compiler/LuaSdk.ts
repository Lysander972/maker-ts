import { Dict, Option } from 'static-oop-for-aot'
import assert from 'node:assert/strict'
import { LuaStack } from './LuaStack.ts'
import ts from 'typescript'
import * as lua from 'typescript-to-lua'
import {
  ContextType,
  getFunctionContextType,
} from 'typescript-to-lua/dist/transformation/utils/function-context.js'

/**
 * @need implementation: impl-sdk-option-boundary
 */
export class LuaSdk {
  public readonly visitors: lua.Visitors = {
    ...Dict.fromEntries([
      [
        ts.SyntaxKind.CallExpression,
        (node: ts.CallExpression, context: lua.TransformationContext): lua.Expression =>
          this.call(node, context),
      ],
      [
        ts.SyntaxKind.PropertyAccessExpression,
        (node: ts.PropertyAccessExpression, context: lua.TransformationContext): lua.Expression =>
          this.property(node, context),
      ],
      [
        ts.SyntaxKind.ElementAccessExpression,
        (node: ts.ElementAccessExpression, context: lua.TransformationContext): lua.Expression =>
          this.property(node, context),
      ],
      [
        ts.SyntaxKind.ExpressionStatement,
        (node: ts.ExpressionStatement, context: lua.TransformationContext): lua.Statement[] =>
          this.statement(node, context),
      ],
      [
        ts.SyntaxKind.BinaryExpression,
        (node: ts.BinaryExpression, context: lua.TransformationContext): lua.Expression =>
          this.assignment(node, context),
      ],
    ]),
  }

  private call(node: ts.CallExpression, context: lua.TransformationContext): lua.Expression {
    const expression: lua.Expression = context.superTransformExpression(node)
    const signature: Option<ts.Signature> = Option.fromUndefined(
      context.checker.getResolvedSignature(node),
    )
    if (signature.isNone()) return expression
    const declaration: Option<ts.Declaration> = Option.fromUndefined(
      signature.value.getDeclaration(),
    )
    if (declaration.isNone() || !this.sdkDeclaration(declaration.value)) return expression
    if (!lua.isCallExpression(expression) && !lua.isMethodCallExpression(expression))
      return expression
    const parameters: readonly ts.Symbol[] = signature.value.getParameters()
    const offset: number = expression.params.length - node.arguments.length
    for (const [index, argument] of node.arguments.entries()) {
      const parameter: Option<ts.Symbol> = Option.fromUndefined(parameters[index])
      const value: Option<lua.Expression> = Option.fromUndefined(expression.params[index + offset])
      if (parameter.isNone() || value.isNone()) continue
      const type: ts.Type = context.checker.getNonNullableType(
        context.checker.getTypeOfSymbolAtLocation(parameter.value, node),
      )
      expression.params[index + offset] = this.argument(argument, type, value.value, context)
    }
    return this.result(expression, signature.value.getReturnType(), context)
  }

  private argument(
    node: ts.Expression,
    type: ts.Type,
    value: lua.Expression,
    context: lua.TransformationContext,
  ): lua.Expression {
    if (this.option(type)) {
      const actual: ts.Type = context.checker.getTypeAtLocation(node)
      return (actual.flags & ts.TypeFlags.Undefined) !== 0 ? value : this.unwrap(value)
    }
    const callback: Option<ts.Signature> = Option.fromUndefined(type.getCallSignatures()[0])
    if (callback.isNone()) return value
    const incoming: readonly boolean[] = callback.value
      .getParameters()
      .map((parameter: ts.Symbol): boolean =>
        this.option(context.checker.getTypeOfSymbolAtLocation(parameter, node)),
      )
    const unwrap: boolean = this.option(callback.value.getReturnType())
    const fn: lua.Identifier = lua.createIdentifier('____sdkCallback')
    const argumentsList: lua.Identifier[] = incoming.map(
      (_nullable: boolean, index: number): lua.Identifier =>
        lua.createIdentifier('____sdkArg' + String(index)),
    )
    const args: lua.Expression[] = argumentsList.map(
      (argument: lua.Identifier, index: number): lua.Expression =>
        incoming[index] === true ? this.wrap(argument) : argument,
    )
    if (getFunctionContextType(context, type) === ContextType.NonVoid)
      args.unshift(lua.createNilLiteral())
    const stack: lua.CallExpression = lua.createCallExpression(lua.createIdentifier('require'), [
      lua.createStringLiteral(LuaStack.module),
    ])
    const run: lua.TableIndexExpression = lua.createTableIndexExpression(
      stack,
      lua.createStringLiteral('run'),
    )
    const adapted: lua.FunctionExpression = lua.createFunctionExpression(
      lua.createBlock([
        lua.createReturnStatement([
          unwrap
            ? this.unwrap(lua.createCallExpression(fn, args))
            : lua.createCallExpression(fn, args),
        ]),
      ]),
    )
    const call: lua.Expression = lua.createCallExpression(run, [adapted])
    const adapter: lua.FunctionExpression = lua.createFunctionExpression(
      lua.createBlock([lua.createReturnStatement([call])]),
      argumentsList,
    )
    return lua.createCallExpression(
      lua.createFunctionExpression(lua.createBlock([lua.createReturnStatement([adapter])]), [fn]),
      [value],
    )
  }

  private result(
    value: lua.Expression,
    type: ts.Type,
    context: lua.TransformationContext,
  ): lua.Expression {
    if (this.option(type)) return this.wrap(value)
    if (!context.checker.isTupleType(type)) return value
    const items: readonly ts.Type[] = context.checker.getTypeArguments(
      type as ts.TupleTypeReference,
    )
    const names: lua.Identifier[] = items.map((_item: ts.Type, index: number): lua.Identifier =>
      lua.createIdentifier('____sdkValue' + String(index)),
    )
    const fields: lua.TableFieldExpression[] = items.map(
      (item: ts.Type, index: number): lua.TableFieldExpression => {
        const name: lua.Identifier = lua.createIdentifier('____sdkValue' + String(index))
        return lua.createTableFieldExpression(this.option(item) ? this.wrap(name) : name)
      },
    )
    return lua.createCallExpression(
      lua.createFunctionExpression(
        lua.createBlock([lua.createReturnStatement([lua.createTableExpression(fields)])]),
        names,
      ),
      [value],
    )
  }

  private property(
    node: ts.PropertyAccessExpression | ts.ElementAccessExpression,
    context: lua.TransformationContext,
  ): lua.Expression {
    const expression: lua.Expression = context.superTransformExpression(node)
    if (!this.sdkProperty(node, context.checker)) return expression
    const parent: ts.Node = node.parent
    if (
      ts.isBinaryExpression(parent) &&
      parent.left === node &&
      parent.operatorToken.kind === ts.SyntaxKind.EqualsToken
    )
      return expression
    return this.wrap(expression)
  }

  private statement(
    node: ts.ExpressionStatement,
    context: lua.TransformationContext,
  ): lua.Statement[] {
    const expression: ts.Expression = node.expression
    const statements: lua.Statement[] = context.superTransformStatements(node)
    if (!ts.isBinaryExpression(expression) || !this.isSdkAssignment(expression, context.checker))
      return statements
    for (const statement of statements) {
      if (!lua.isAssignmentStatement(statement)) continue
      statement.right = statement.right.map((value: lua.Expression): lua.Expression =>
        this.unwrap(value),
      )
    }
    return statements
  }

  private isSdkAssignment(node: ts.BinaryExpression, checker: ts.TypeChecker): boolean {
    return (
      node.operatorToken.kind === ts.SyntaxKind.EqualsToken &&
      (ts.isPropertyAccessExpression(node.left) || ts.isElementAccessExpression(node.left)) &&
      this.sdkProperty(node.left, checker)
    )
  }

  private assignment(
    node: ts.BinaryExpression,
    context: lua.TransformationContext,
  ): lua.Expression {
    if (!this.isSdkAssignment(node, context.checker)) return context.superTransformExpression(node)
    const right: ts.Expression = node.right
    const value: lua.Expression = context.transformExpression(right)
    const left: lua.Expression = context.transformExpression(node.left)
    assert.ok(lua.isAssignmentLeftHandSideExpression(left))
    const result: lua.Identifier = lua.createIdentifier('____sdkAssigned')
    return lua.createCallExpression(
      lua.createFunctionExpression(
        lua.createBlock([
          lua.createAssignmentStatement(left, this.unwrap(result)),
          lua.createReturnStatement([result]),
        ]),
        [result],
      ),
      [value],
    )
  }

  private sdkProperty(node: ts.Expression, checker: ts.TypeChecker): boolean {
    if (!this.option(checker.getTypeAtLocation(node))) return false
    const symbol: Option<ts.Symbol> = Option.fromUndefined(checker.getSymbolAtLocation(node))
    if (symbol.isNone()) return false
    return Option.fromUndefined(symbol.value.getDeclarations()).mapOr(
      false,
      (declarations: readonly ts.Declaration[]): boolean =>
        declarations.some((declaration: ts.Declaration): boolean =>
          this.sdkDeclaration(declaration),
        ),
    )
  }

  private sdkDeclaration(declaration: ts.Declaration): boolean {
    const source: ts.SourceFile = declaration.getSourceFile()
    return (
      source.isDeclarationFile &&
      source.statements.some(
        (statement: ts.Statement): boolean =>
          ts.isModuleDeclaration(statement) &&
          ts.isStringLiteral(statement.name) &&
          (statement.name.text === 'maker' || statement.name.text === 'maker/ui'),
      )
    )
  }

  private option(type: ts.Type): boolean {
    if (type.aliasSymbol?.name === 'Option') return true
    if (!type.isUnion()) return false
    const names: ReadonlySet<string> = new Set(
      type.types.map((part: ts.Type): string =>
        Option.fromUndefined(part.getSymbol()).mapOr(
          '',
          (symbol: ts.Symbol): string => symbol.name,
        ),
      ),
    )
    return names.size === 2 && names.has('Some') && names.has('None')
  }

  private wrap(value: lua.Expression): lua.Expression {
    const library: lua.CallExpression = lua.createCallExpression(lua.createIdentifier('require'), [
      lua.createStringLiteral('static-oop-for-aot'),
    ])
    const option: lua.TableIndexExpression = lua.createTableIndexExpression(
      library,
      lua.createStringLiteral('Option'),
    )
    return lua.createMethodCallExpression(option, lua.createIdentifier('fromNullable'), [value])
  }

  private unwrap(value: lua.Expression): lua.Expression {
    return lua.createMethodCallExpression(value, lua.createIdentifier('toUndefined'), [])
  }
}
