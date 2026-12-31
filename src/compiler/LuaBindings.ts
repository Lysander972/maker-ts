import { Option } from 'static-oop-for-aot'
import assert from 'node:assert/strict'
import * as lua from 'typescript-to-lua'
import ts from 'typescript'
import luaparse from 'luaparse'

interface Binding {
  readonly scope: Scope
  readonly declaration: lua.Identifier
  readonly statement: lua.Statement
  readonly references: lua.Identifier[]
  readonly shadow: boolean
  usedAsAlias: boolean
}

// 初始化式里的回调要避让左侧名称，但读取同名变量时仍应找到外层绑定。
class Scope {
  private readonly allocated: Set<string> = new Set()
  public readonly visible: Map<string, Binding> = new Map()
  public readonly reserved: Set<string> = new Set()
  private readonly parent: Option<Scope>
  public constructor(parent: Option<Scope> = Option.None()) {
    this.parent = parent
  }
  public child(): Scope {
    return new Scope(Option.Some(this))
  }
  public lookup(name: string): Option<Binding> {
    const binding: Option<Binding> = Option.fromUndefined(this.visible.get(name))
    if (binding.isSome()) return binding
    return this.parent.flatMap((outer: Scope): Option<Binding> => outer.lookup(name))
  }
  public taken(name: string): boolean {
    return (
      this.reserved.has(name) ||
      this.allocated.has(name) ||
      this.parent.mapOr(false, (outer: Scope): boolean => outer.taken(name))
    )
  }
  public allocate(stem: string, occupied: ReadonlySet<string>): string {
    let name: string = stem
    let suffix: number = 2
    while (occupied.has(name) || this.taken(name)) {
      name = stem + String(suffix)
      suffix += 1
    }
    this.allocated.add(name)
    return name
  }
}

interface LibraryReceiver {
  readonly start: number
  readonly end: number
  readonly uses: number[]
}

/**
 * 每个模块先解析所有词法绑定，再分配名称，避免占用后声明的局部名或全局名。
 * @need implementation: impl-lua-lsp
 * @need implementation: impl-aot-class-calls
 */
export class LuaBindings {
  // 锁定的 TSTL 运行库以 self 为首参。用 Lua 语法位置区分各层接收者，保留库内原有行号。
  public static library(source: string): string {
    if (!source.includes('self')) return source
    const lines: number[] = []
    let offset: number = 0
    for (const line of source.split('\n')) {
      lines.push(offset)
      offset += line.length + 1
    }
    const position = (node: luaparse.Node, end: boolean): number => {
      const locOption: Option<NonNullable<luaparse.Node['loc']>> = Option.fromUndefined(node.loc)
      assert.ok(locOption.isSome())
      const loc: NonNullable<luaparse.Node['loc']> = locOption.value
      const point: NonNullable<luaparse.Node['loc']>['start'] = end ? loc.end : loc.start
      const lineOffset: Option<number> = Option.fromUndefined(lines.at(point.line - 1))
      assert.ok(lineOffset.isSome())
      return lineOffset.value + point.column
    }
    const occupied: Set<string> = new Set()
    const receivers: LibraryReceiver[] = []
    const identifiers: number[] = []
    luaparse.parse(source, {
      luaVersion: '5.3',
      locations: true,
      comments: false,
      onCreateNode(node: luaparse.Node): void {
        if (node.type === 'Identifier') {
          occupied.add(node.name)
          if (node.name === 'self') identifiers.push(position(node, false))
        }
        if (node.type !== 'FunctionDeclaration') return
        const first: Option<luaparse.Node> = Option.fromUndefined(node.parameters[0])
        if (first.isSome() && first.value.type === 'Identifier' && first.value.name === 'self')
          receivers.push({
            start: position(first.value, false),
            end: position(node, true),
            uses: [],
          })
      },
    })
    // onCreateNode 按内层到外层完成函数，第一个包含该位置的函数即绑定来源。
    for (const index of identifiers) {
      const receiver: Option<LibraryReceiver> = Option.fromUndefined(
        receivers.find((item: LibraryReceiver): boolean => item.start <= index && index < item.end),
      )
      if (receiver.isSome()) receiver.value.uses.push(index)
    }
    const edits: Map<number, string> = new Map()
    const scope: Scope = new Scope()
    for (const receiver of receivers) {
      const unused: boolean = receiver.uses.length === 1
      if (
        !unused &&
        !receivers.some(
          (outer: LibraryReceiver): boolean =>
            outer.start < receiver.start && receiver.end < outer.end,
        )
      )
        continue
      const name: string = scope.allocate(unused ? '_self' : 'self', occupied)
      for (const index of receiver.uses) edits.set(index, name)
      edits.set(receiver.start, name + ' --[[self -> ' + name + ']]')
    }
    let result: string = source
    for (const [index, name] of [...edits].sort(
      (a: [number, string], b: [number, string]): number => b[0] - a[0],
    ))
      result = result.slice(0, index) + name + result.slice(index + 4)
    return result
  }

  private readonly occupied: Set<string> = new Set()
  private readonly locals: Binding[] = []
  private readonly exports: Map<string, Binding> = new Map()
  private readonly aliases: Map<lua.Expression, Binding> = new Map()
  private readonly written: Set<string> = new Set()
  private readonly reassigned: Set<string> = new Set()
  private readonly receivers: Map<number, ts.Identifier> = new Map()

  private readonly source: ts.SourceFile
  private readonly directCalls: WeakMap<lua.Expression, lua.CallExpression>
  public constructor(
    file: lua.File,
    source: ts.SourceFile,
    directCalls: WeakMap<lua.Expression, lua.CallExpression>,
  ) {
    this.source = source
    this.directCalls = directCalls
    const visit = (node: ts.Node): void => {
      if (ts.isFunctionLike(node)) {
        const first: Option<ts.BindingName> = Option.fromUndefined(node.parameters[0]).map(
          (parameter: ts.ParameterDeclaration): ts.BindingName => parameter.name,
        )
        if (first.isSome() && ts.isIdentifier(first.value) && first.value.text === 'this')
          this.receivers.set(node.getStart(), first.value)
      }
      ts.forEachChild(node, visit)
    }
    visit(source)
    this.statements(file.statements, new Scope())
    // 可重新赋值的导出必须继续从导出表读取。
    for (const [node, local] of this.aliases) {
      if (this.reassigned.has(local.declaration.text)) this.aliases.delete(node)
      else local.usedAsAlias = true
    }
    for (const binding of this.locals) this.rename(binding)
  }

  public alias(expression: lua.Expression): Option<lua.Identifier> {
    return Option.fromUndefined(this.aliases.get(expression)).map(
      (binding: Binding): lua.Identifier => binding.declaration,
    )
  }

  private rename(binding: Binding): void {
    const { declaration, references, shadow, statement }: Binding = binding
    const base: string = declaration.text
    const unused: boolean = !binding.usedAsAlias && references.length === 0 && !base.startsWith('_')
    if (!unused && !shadow) return
    const stem: string = unused ? '_' + base : base
    const name: string = binding.scope.allocate(stem, this.occupied)
    const original: string = Option.fromUndefined(declaration.originalName).getOr(base)
    for (const node of [declaration, ...references]) {
      node.originalName = original
      node.text = name
    }
    const note: string = ' TS ' + original + ' -> ' + name
    statement.leadingComments = [note, ...Option.fromUndefined(statement.leadingComments).getOr([])]
  }

  private declare(id: lua.Identifier, statement: lua.Statement, scope: Scope): Binding {
    this.occupied.add(id.text)
    const binding: Binding = {
      scope,
      declaration: id,
      statement,
      references: [],
      usedAsAlias: false,
      shadow: scope.taken(id.text) && id.text !== '_' && id.text !== '____',
    }
    this.locals.push(binding)
    scope.visible.set(id.text, binding)
    scope.reserved.add(id.text)
    return binding
  }

  private static exportKey(node: lua.Expression): string {
    if (
      lua.isTableIndexExpression(node) &&
      lua.isIdentifier(node.table) &&
      node.table.text === '____exports' &&
      lua.isStringLiteral(node.index)
    )
      return node.index.value
    return ''
  }

  private local(statement: lua.VariableDeclarationStatement, scope: Scope): void {
    if (lua.isFunctionDefinition(statement)) {
      for (const id of statement.left) this.declare(id, statement, scope)
      this.expression(statement.right[0], scope, statement)
      return
    }
    const right: Option<lua.Expression[]> = Option.fromUndefined(statement.right)
    if (right.isSome()) {
      const initializer: Scope = scope.child()
      for (const id of statement.left) initializer.reserved.add(id.text)
      for (const value of right.value) this.expression(value, initializer, statement)
    }
    for (const [i, id] of statement.left.entries()) {
      const binding: Binding = this.declare(id, statement, scope)
      const value: Option<lua.Expression> = right.flatMap(
        (values: readonly lua.Expression[]): Option<lua.Expression> =>
          Option.fromUndefined(values.at(i)),
      )
      if (value.isSome() && LuaBindings.exportKey(value.value) === id.text)
        this.exports.set(id.text, binding)
    }
  }

  private assign(statement: lua.AssignmentStatement, scope: Scope): void {
    for (const target of statement.left) {
      const key: string = LuaBindings.exportKey(target)
      if (key === '') this.expression(target, scope, statement)
      else {
        if (this.written.has(key)) this.reassigned.add(key)
        this.written.add(key)
      }
    }
    for (const value of statement.right) this.expression(value, scope, statement)
  }

  private statements(statements: readonly lua.Statement[], scope: Scope): void {
    for (const statement of statements) {
      if (lua.isVariableDeclarationStatement(statement)) this.local(statement, scope)
      else if (lua.isAssignmentStatement(statement)) this.assign(statement, scope)
      else if (lua.isDoStatement(statement)) this.statements(statement.statements, scope.child())
      else if (lua.isIfStatement(statement)) this.branch(statement, scope)
      else if (lua.isIterationStatement(statement)) this.loop(statement, scope)
      else if (lua.isExpressionStatement(statement))
        this.expression(statement.expression, scope, statement)
      else if (lua.isReturnStatement(statement)) {
        for (const value of statement.expressions) this.expression(value, scope, statement)
      }
    }
  }

  private branch(statement: lua.IfStatement, scope: Scope): void {
    this.expression(statement.condition, scope, statement)
    this.statements(statement.ifBlock.statements, scope.child())
    const other: Option<NonNullable<lua.IfStatement['elseBlock']>> = Option.fromUndefined(
      statement.elseBlock,
    )
    if (other.isNone()) return
    if (lua.isBlock(other.value)) this.statements(other.value.statements, scope.child())
    else this.branch(other.value, scope)
  }

  private loop(statement: lua.IterationStatement, scope: Scope): void {
    const inner: Scope = scope.child()
    if (lua.isForInStatement(statement)) {
      for (const expr of statement.expressions) this.expression(expr, scope, statement)
      for (const id of statement.names) this.declare(id, statement, inner)
    } else if (lua.isForStatement(statement)) {
      this.expression(statement.controlVariableInitializer, scope, statement)
      this.expression(statement.limitExpression, scope, statement)
      const step: Option<lua.Expression> = Option.fromUndefined(statement.stepExpression)
      if (step.isSome()) this.expression(step.value, scope, statement)
      this.declare(statement.controlVariable, statement, inner)
    } else if (lua.isWhileStatement(statement))
      this.expression(statement.condition, scope, statement)
    this.statements(statement.body.statements, inner)
    if (lua.isRepeatStatement(statement)) this.expression(statement.condition, inner, statement)
  }

  private receiver(param: lua.Identifier, node: lua.FunctionExpression): void {
    const line: Option<number> = Option.fromUndefined(node.line)
    const column: Option<number> = Option.fromUndefined(node.column)
    if (line.isNone() || column.isNone()) return
    const start: number = this.source.getPositionOfLineAndCharacter(line.value, column.value)
    const explicit: Option<ts.Identifier> = Option.fromUndefined(this.receivers.get(start))
    if (explicit.isSome()) lua.setNodeOriginal(param, explicit.value)
    else lua.setNodePosition(param, node)
  }

  private closure(node: lua.FunctionExpression, scope: Scope, statement: lua.Statement): void {
    const inner: Scope = scope.child()
    for (const param of Option.fromUndefined(node.params).getOr([])) {
      if (param.text === 'self') this.receiver(param, node)
      this.declare(param, statement, inner)
    }
    this.statements(node.body.statements, inner)
  }

  public resolveCall(node: lua.Expression): lua.Expression {
    return Option.fromUndefined<lua.Expression>(this.directCalls.get(node)).getOr(node)
  }

  private expression(original: lua.Expression, scope: Scope, statement: lua.Statement): void {
    const node: lua.Expression = this.resolveCall(original)
    if (lua.isIdentifier(node)) {
      this.occupied.add(node.text)
      const binding: Option<Binding> = scope.lookup(node.text)
      if (binding.isSome()) binding.value.references.push(node)
    } else if (lua.isFunctionExpression(node)) this.closure(node, scope, statement)
    else {
      if (lua.isTableIndexExpression(node)) {
        const key: string = LuaBindings.exportKey(node)
        const alias: Option<Binding> = Option.fromUndefined(this.exports.get(key))
        if (
          alias.isSome() &&
          scope.lookup(key).mapOr(false, (binding: Binding): boolean => binding === alias.value)
        )
          this.aliases.set(node, alias.value)
      }
      for (const child of LuaBindings.operands(node)) this.expression(child, scope, statement)
    }
  }

  private static operands(node: lua.Expression): lua.Expression[] {
    if (lua.isTableIndexExpression(node)) return [node.table, node.index]
    if (lua.isCallExpression(node)) return [node.expression, ...node.params]
    if (lua.isMethodCallExpression(node)) return [node.prefixExpression, ...node.params]
    if (lua.isTableExpression(node))
      return node.fields.flatMap((field: lua.TableFieldExpression): lua.Expression[] =>
        Option.fromUndefined(field.key).mapOr(
          [field.value],
          (key: lua.Expression): lua.Expression[] => [key, field.value],
        ),
      )
    if (lua.isBinaryExpression(node)) return [node.left, node.right]
    if (lua.isUnaryExpression(node)) return [node.operand]
    if (lua.isParenthesizedExpression(node)) return [node.expression]
    if (lua.isConditionalExpression(node)) return [node.condition, node.whenTrue, node.whenFalse]
    return []
  }
}
