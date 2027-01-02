import { Dict, Option } from 'static-oop-for-aot'
import assert from 'node:assert/strict'
import {
  CALL,
  findVariable,
  getPropertyName,
  getStaticValue,
  getStringIfConstant,
  ReferenceTracker,
  type StaticValue,
  type TraceMap,
  type TrackedReferences,
} from '@eslint-community/eslint-utils'
import { posix, win32 } from 'node:path'
import type { Rule, Scope } from 'eslint'
import type { Node as EstreeNode } from 'estree'
interface MockReference {
  readonly node: Rule.Node
  readonly info: string
}
interface ConcurrentReference {
  readonly node: Rule.Node
  readonly path: readonly string[]
  readonly info: string
}
interface StaticPath {
  readonly expression: EstreeNode
}

/** @anchor test-file-isolation */
export class TestFileIsolation {
  private static readonly firstPath: readonly string[] = [
    'appendFile',
    'chmod',
    'chown',
    'createWriteStream',
    'lchmod',
    'lchown',
    'lutimes',
    'mkdir',
    'mkdtemp',
    'mkdtempDisposable',
    'open',
    'rm',
    'rmdir',
    'truncate',
    'unlink',
    'utimes',
    'writeFile',
  ]
  private static readonly destination: readonly string[] = ['copyFile', 'cp', 'link', 'symlink']
  private static readonly fileModules: readonly string[] = [
    'fs',
    'node:fs',
    'fs/promises',
    'node:fs/promises',
  ]
  private constructor() {}

  public static readonly rule: Rule.RuleModule = {
    meta: {
      schema: [],
      messages: {
        shared:
          '测试不得将共享路径交给真实文件写入或工作区自愈。请使用隔离 mock 或独占测试工作区。',
        unknown: '并发用例的文件写入必须具有可静态追溯的独占目录或由模块替身处理。',
        concurrent:
          '修改文件模块或文件服务原型的 mock 必须在串行用例中执行，Vitest 文件级隔离继续生效。',
      },
    },
    create(context: Rule.RuleContext): Rule.RuleListener {
      return {
        'Program:exit'(): void {
          TestFileIsolation.check(context)
        },
      }
    },
  }

  private static check(context: Rule.RuleContext): void {
    const native: TraceMap<readonly number[]> = TestFileIsolation.nativeCalls()
    const files: TraceMap<readonly number[]> = { ...native, promises: native }
    const trace: TraceMap<readonly number[]> = {
      fs: files,
      'node:fs': files,
      'fs/promises': native,
      'node:fs/promises': native,
      'write-file-atomic': { [CALL]: [0], sync: { [CALL]: [0] } },
    }
    const tracker: ReferenceTracker = new ReferenceTracker(
      context.sourceCode.getScope(context.sourceCode.ast),
      { mode: 'legacy' },
    )
    const mockedMethods: ReadonlySet<string> = TestFileIsolation.mockedMethods(context, tracker)
    const parameterized: TraceMap<string> = { [CALL]: 'options' }
    const explicit: TraceMap<string> = { [CALL]: 'concurrent' }
    const selection: TraceMap<string> = {
      [CALL]: 'options',
      each: parameterized,
      for: parameterized,
      concurrent: { ...explicit, each: explicit, for: explicit },
    }
    const suites: TraceMap<string> = {
      vitest: { test: selection, it: selection, describe: selection },
    }
    const testReferences: readonly ConcurrentReference[] = [...tracker.iterateEsmReferences(suites)]
    const cases: ReadonlySet<object> = new Set(
      testReferences
        .filter(({ path }: ConcurrentReference): boolean =>
          Option.fromUndefined(path.at(1)).mapOr(
            true,
            (segment: string): boolean => segment !== 'describe',
          ),
        )
        .map(({ node }: ConcurrentReference): object => TestFileIsolation.registration(node)),
    )
    const concurrent: ReadonlySet<object> = new Set(
      testReferences.flatMap(({ node, info }: ConcurrentReference): readonly object[] => {
        const registration: Rule.Node = TestFileIsolation.registration(node)
        return info === 'concurrent' || TestFileIsolation.concurrentOption(context, registration)
          ? [registration]
          : []
      }),
    )
    for (const reference of [
      ...Array.from(tracker.iterateEsmReferences(trace)).filter(
        (reference: TrackedReferences<readonly number[]>): boolean =>
          !mockedMethods.has(reference.path.join('/')),
      ),
      ...tracker.iterateCjsReferences(trace),
    ]) {
      if (reference.node.type !== 'CallExpression') continue
      const ancestors: readonly object[] = context.sourceCode.getAncestors(reference.node)
      const concurrentScope: boolean = ancestors.some((ancestor: object): boolean =>
        concurrent.has(ancestor),
      )
      const testCase: Option<object> = Option.fromUndefined(
        ancestors.findLast((ancestor: object): boolean => cases.has(ancestor)),
      )
      TestFileIsolation.checkPaths(
        context,
        reference.node.arguments,
        Option.fromUndefined(reference.path.at(-1)),
        reference.info,
        concurrentScope,
        testCase,
      )
    }
    if (concurrent.size > 0) TestFileIsolation.checkMockConcurrency(context, tracker)
  }

  private static registration(node: Rule.Node): Rule.Node {
    const parent: Option<Rule.Node> = Option.fromNullable(node.parent)
    if (parent.isSome() && parent.value.type === 'CallExpression' && parent.value.callee === node)
      return parent.value
    return node
  }

  private static concurrentOption(context: Rule.RuleContext, node: Rule.Node): boolean {
    if (node.type !== 'CallExpression') return false
    return Option.fromUndefined(node.arguments.at(1)).mapOr(
      false,
      (options: StaticPath['expression']): boolean => {
        if (options.type !== 'ObjectExpression') return false
        for (const property of options.properties) {
          if (
            property.type === 'Property' &&
            Option.fromNullable(
              getPropertyName(property, context.sourceCode.getScope(property)),
            ).mapOr(false, (name: string): boolean => name === 'concurrent') &&
            Option.fromNullable(
              getStaticValue(property.value, context.sourceCode.getScope(property)),
            ).mapOr(false, (result: StaticValue): boolean => result.value === true)
          )
            return true
        }
        return false
      },
    )
  }

  private static mockedMethods(
    context: Rule.RuleContext,
    tracker: ReferenceTracker,
  ): ReadonlySet<string> {
    const mock: TraceMap<string> = {
      vitest: { vi: { mock: { [CALL]: 'mock' }, fn: { [CALL]: 'fn' } } },
    }
    const references: readonly MockReference[] = [...tracker.iterateEsmReferences(mock)]
    const emptyStubs: ReadonlySet<object> = new Set(
      references
        .filter(
          ({ node, info }: MockReference): boolean =>
            info === 'fn' && node.type === 'CallExpression' && node.arguments.length === 0,
        )
        .map(({ node }: MockReference): object => node),
    )
    const mocks: Set<string> = new Set()
    for (const { node, info } of references) {
      if (
        node.type !== 'CallExpression' ||
        info !== 'mock' ||
        context.sourceCode.getAncestors(node).length !== 2
      )
        continue
      const module: Option<string> = TestFileIsolation.valuePath(
        context,
        Option.fromUndefined(node.arguments.at(0)),
      )
      const factory: Option<EstreeNode> = Option.fromUndefined(node.arguments.at(1))
      if (
        module.isNone() ||
        !TestFileIsolation.fileModules.includes(module.value) ||
        factory.isNone() ||
        factory.value.type !== 'ArrowFunctionExpression' ||
        factory.value.body.type !== 'ObjectExpression'
      )
        continue
      for (const method of TestFileIsolation.replacedMembers(
        context,
        factory.value.body,
        emptyStubs,
      ))
        mocks.add(module.value + '/' + method)
    }
    return mocks
  }

  private static replacedMembers(
    context: Rule.RuleContext,
    factoryResult: StaticPath['expression'],
    emptyStubs: ReadonlySet<object>,
  ): ReadonlySet<string> {
    const methods: Set<string> = new Set()
    if (factoryResult.type !== 'ObjectExpression') return methods
    for (const property of factoryResult.properties) {
      if (property.type !== 'Property') return new Set()
      const member: Option<string> = Option.fromNullable(
        getPropertyName(property, context.sourceCode.getScope(property)),
      )
      if (member.isNone()) return new Set()
      if (emptyStubs.has(property.value)) methods.add(member.value)
      else methods.delete(member.value)
    }
    return methods
  }

  private static nativeCalls(): TraceMap<readonly number[]> {
    const trace: Map<string, TraceMap<readonly number[]>> = new Map()
    const mutations: readonly (readonly [readonly string[], readonly number[]])[] = [
      [TestFileIsolation.firstPath, [0]],
      [TestFileIsolation.destination, [1]],
      [['rename'], [0, 1]],
    ]
    for (const [members, paths] of mutations) {
      for (const member of members) {
        const mutation: TraceMap<readonly number[]> = { [CALL]: paths }
        trace.set(member, mutation)
        trace.set(member + 'Sync', mutation)
      }
    }
    return Dict.fromEntries(trace)
  }

  private static checkPaths(
    context: Rule.RuleContext,
    arguments_: readonly EstreeNode[],
    method: Option<string>,
    indexes: readonly number[],
    concurrentScope: boolean,
    testCase: Option<object>,
  ): void {
    assert.ok(method.isSome())
    const name: string = method.value
    if (name === 'open' || name === 'openSync') {
      const flags: Option<string> = TestFileIsolation.valuePath(
        context,
        Option.fromUndefined(arguments_.at(1)),
      )
      if (flags.isSome() && ['r', 'rs'].includes(flags.value)) return
    }
    for (const index of indexes) {
      const argument: Option<EstreeNode> = Option.fromUndefined(arguments_.at(index))
      if (argument.isNone() || argument.value.type === 'SpreadElement') continue
      const location: Option<string> = TestFileIsolation.location(context, argument.value)
      if (location.isSome() && !TestFileIsolation.sharedDirectorySetup(name, location.value))
        context.report({ node: argument.value, messageId: 'shared' })
      if (
        location.isNone() &&
        concurrentScope &&
        !testCase.mapOr(false, (test: object): boolean =>
          TestFileIsolation.isolatedPath(context, argument.value, test),
        )
      )
        context.report({ node: argument.value, messageId: 'unknown' })
    }
  }

  private static sharedDirectorySetup(name: string, location: string): boolean {
    const normalized: string = posix.normalize(location.replaceAll('\\', '/'))
    return (
      (name === 'mkdir' || name === 'mkdirSync' || name.startsWith('mkdtemp')) &&
      (normalized === '.tmp' || normalized.startsWith('.tmp/'))
    )
  }

  // 常量和导入绑定使用 ESLint 原生解析，临时目录路径由实际分配决定。
  private static location(
    context: Rule.RuleContext,
    expression: StaticPath['expression'],
  ): Option<string> {
    const value: Option<string> = TestFileIsolation.valuePath(context, Option.Some(expression))
    if (value.isSome()) return value
    if (expression.type === 'Identifier') return TestFileIsolation.initializer(context, expression)
    if (
      expression.type === 'NewExpression' &&
      expression.callee.type === 'Identifier' &&
      expression.callee.name === 'URL'
    )
      return TestFileIsolation.valuePath(context, Option.fromUndefined(expression.arguments.at(0)))
    if (expression.type !== 'CallExpression') return Option.None()
    if (
      expression.callee.type === 'MemberExpression' &&
      expression.callee.object.type === 'Identifier' &&
      expression.callee.object.name === 'process' &&
      Option.fromNullable(
        getPropertyName(expression.callee, context.sourceCode.getScope(expression)),
      ).mapOr(false, (name: string): boolean => name === 'cwd')
    )
      return Option.Some('.')
    const method: Option<string> = TestFileIsolation.pathMethod(context, expression.callee)
    return method.flatMap((name: string): Option<string> =>
      TestFileIsolation.pathArguments(context, expression.arguments, name),
    )
  }

  private static initializer(
    context: Rule.RuleContext,
    expression: StaticPath['expression'],
  ): Option<string> {
    if (expression.type !== 'Identifier') return Option.None()
    return TestFileIsolation.boundInitializer(context, expression).flatMap(
      (node: StaticPath['expression']): Option<string> => TestFileIsolation.location(context, node),
    )
  }

  private static boundInitializer(
    context: Rule.RuleContext,
    expression: StaticPath['expression'],
  ): Option<StaticPath['expression']> {
    if (expression.type !== 'Identifier') return Option.None()
    const binding: Option<Scope.Variable> = Option.fromNullable(
      findVariable(context.sourceCode.getScope(expression), expression),
    )
    if (binding.isNone()) return Option.None()
    const variable: Scope.Variable = binding.get()
    if (
      variable.defs.length !== 1 ||
      variable.references.some(
        (reference: Scope.Reference): boolean =>
          reference.isWrite() &&
          Option.fromUndefined(reference.init).mapOr(true, (init: boolean): boolean => !init),
      )
    )
      return Option.None()
    const definitionOption: Option<Scope.Definition> = Option.fromUndefined(variable.defs.at(0))
    assert.ok(definitionOption.isSome())
    const definition: Scope.Definition = definitionOption.value
    if (definition.node.type !== 'VariableDeclarator') return Option.None()
    return Option.fromNullable(definition.node.init).filter(
      (node: StaticPath['expression']): boolean => {
        const current: Option<NonNullable<Rule.Node['range']>> = Option.fromNullable(node.range)
        const use: Option<NonNullable<Rule.Node['range']>> = Option.fromNullable(expression.range)
        assert.ok(current.isSome() && use.isSome())
        return current.value[0] < use.value[0]
      },
    )
  }

  private static isolatedPath(
    context: Rule.RuleContext,
    expression: StaticPath['expression'],
    suite: object,
  ): boolean {
    if (expression.type === 'AwaitExpression')
      return TestFileIsolation.isolatedPath(context, expression.argument, suite)
    if (expression.type === 'Identifier')
      return TestFileIsolation.boundInitializer(context, expression).mapOr(
        false,
        (initializer: StaticPath['expression']): boolean =>
          TestFileIsolation.isolatedPath(context, initializer, suite),
      )
    if (expression.type !== 'CallExpression') return false
    if (TestFileIsolation.pathMethod(context, expression.callee).isSome()) {
      const root: Option<StaticPath['expression']> = Option.fromUndefined(
        expression.arguments.at(0),
      )
      return root.mapOr(
        false,
        (path: StaticPath['expression']): boolean =>
          path.type !== 'SpreadElement' &&
          TestFileIsolation.isolatedPath(context, path, suite) &&
          expression.arguments
            .slice(1)
            .every((part: StaticPath['expression']): boolean =>
              TestFileIsolation.valuePath(context, Option.Some(part)).mapOr(
                false,
                (value: string): boolean =>
                  !win32.isAbsolute(value) &&
                  !value.replaceAll('\\', '/').split('/').includes('..'),
              ),
            ),
      )
    }
    if (expression.callee.type !== 'Identifier') return false
    if (
      !context.sourceCode
        .getAncestors(expression)
        .some((ancestor: object): boolean => ancestor === suite)
    )
      return false
    const binding: Option<Scope.Variable> = Option.fromNullable(
      findVariable(context.sourceCode.getScope(expression), expression.callee),
    )
    return binding.mapOr(false, (variable: Scope.Variable): boolean =>
      variable.defs.some(
        (definition: Scope.Definition): boolean =>
          definition.type === 'ImportBinding' &&
          definition.node.type === 'ImportSpecifier' &&
          definition.node.imported.type === 'Identifier' &&
          ['mkdtemp', 'mkdtempSync'].includes(definition.node.imported.name) &&
          TestFileIsolation.fileModules.includes(
            Option.fromNullable(definition.parent.source.value).mapOr('', String),
          ),
      ),
    )
  }

  private static pathMethod(
    context: Rule.RuleContext,
    expression: StaticPath['expression'],
  ): Option<string> {
    const scope: ReturnType<Rule.RuleContext['sourceCode']['getScope']> =
      context.sourceCode.getScope(expression)
    const target: StaticPath['expression'] =
      expression.type === 'MemberExpression' ? expression.object : expression
    if (target.type !== 'Identifier') return Option.None()
    const binding: Option<Scope.Variable> = Option.fromNullable(findVariable(scope, target))
    const declaration: Option<Scope.Definition> = binding.flatMap(
      (variable: Scope.Variable): Option<Scope.Definition> =>
        Option.fromUndefined(variable.defs.at(0)),
    )
    if (
      declaration.isNone() ||
      declaration.value.type !== 'ImportBinding' ||
      !['path', 'node:path'].includes(
        Option.fromNullable(declaration.value.parent.source.value).mapOr('', String),
      )
    )
      return Option.None()
    const specifier: Scope.Definition['node'] = declaration.value.node
    const name: Option<string> =
      expression.type === 'MemberExpression'
        ? Option.fromNullable(getPropertyName(expression, scope))
        : specifier.type === 'ImportSpecifier' && specifier.imported.type === 'Identifier'
          ? Option.Some(specifier.imported.name)
          : Option.None()
    return name.filter((value: string): boolean => value === 'join' || value === 'resolve')
  }

  private static pathArguments(
    context: Rule.RuleContext,
    arguments_: readonly StaticPath['expression'][],
    method: string,
  ): Option<string> {
    let root: Option<string> = Option.None()
    for (const argument of arguments_) {
      if (argument.type === 'SpreadElement') return Option.None()
      const part: Option<string> = TestFileIsolation.location(context, argument)
      if (part.isNone()) return root
      root = Option.Some(
        root.match({
          None: (): string => part.value,
          Some: (base: string): string =>
            method === 'resolve' && win32.isAbsolute(part.value)
              ? part.value
              : posix.join(base, part.value),
        }),
      )
    }
    return root
  }

  private static valuePath(
    context: Rule.RuleContext,
    expression: Option<StaticPath['expression']>,
  ): Option<string> {
    return expression.flatMap((value: StaticPath['expression']): Option<string> =>
      Option.fromNullable(getStringIfConstant(value, context.sourceCode.getScope(value))),
    )
  }

  private static checkMockConcurrency(context: Rule.RuleContext, tracker: ReferenceTracker): void {
    const mocks: TraceMap<string> = {
      vitest: {
        vi: { spyOn: { [CALL]: 'spy' }, mock: { [CALL]: 'module' }, doMock: { [CALL]: 'module' } },
      },
      'node:test': { mock: { method: { [CALL]: 'spy' }, module: { [CALL]: 'module' } } },
    }
    for (const { node, info } of tracker.iterateEsmReferences(mocks)) {
      if (node.type !== 'CallExpression') continue
      if (info === 'module') {
        const module: Option<string> = TestFileIsolation.valuePath(
          context,
          Option.fromUndefined(node.arguments.at(0)),
        )
        if (
          module.mapOr(false, (name: string): boolean =>
            TestFileIsolation.fileModules.includes(name),
          )
        )
          context.report({ node, messageId: 'concurrent' })
        continue
      }
      if (
        Option.fromUndefined(node.arguments.at(0)).mapOr(
          false,
          (target: StaticPath['expression']): boolean =>
            TestFileIsolation.sharedSpy(context, target),
        )
      )
        context.report({ node, messageId: 'concurrent' })
    }
  }

  private static sharedSpy(context: Rule.RuleContext, target: StaticPath['expression']): boolean {
    const receiver: StaticPath['expression'] =
      target.type === 'MemberExpression' ? target.object : target
    if (receiver.type !== 'Identifier') return false
    const scope: Scope.Scope = context.sourceCode.getScope(receiver)
    const prototype: boolean =
      target.type === 'MemberExpression' &&
      Option.fromNullable(getPropertyName(target, scope)).mapOr(
        false,
        (name: string): boolean => name === 'prototype',
      )
    const binding: Option<Scope.Variable> = Option.fromNullable(findVariable(scope, receiver))
    return binding.mapOr(false, (variable: Scope.Variable): boolean =>
      variable.defs.some((definition: Scope.Definition): boolean => {
        if (definition.type !== 'ImportBinding') return false
        const module: string = Option.fromNullable(definition.parent.source.value).mapOr('', String)
        return prototype && TestFileIsolation.fileModules.includes(module)
      }),
    )
  }
}
