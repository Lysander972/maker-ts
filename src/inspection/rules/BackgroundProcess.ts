import { Option } from 'static-oop-for-aot'
import { findVariable, getPropertyName, getStringIfConstant } from '@eslint-community/eslint-utils'
import { relative, resolve, dirname, win32 } from 'node:path'
import type { Rule, Scope } from 'eslint'
import type { Literal, Node, Property } from 'estree'
import { z } from 'zod'

/** @anchor background-process-boundary */
export class BackgroundProcess {
  private static readonly modules: ReadonlySet<string> = new Set([
    'child_process',
    'node:child_process',
    'execa',
  ])
  private static readonly commands: ReadonlySet<string> = new Set([
    'spawn',
    'spawnSync',
    'execFile',
    'execFileSync',
    'execa',
  ])
  private static readonly shells: ReadonlySet<string> = new Set([
    'bash',
    'cmd',
    'conhost',
    'cscript',
    'dash',
    'fish',
    'ksh',
    'openconsole',
    'powershell',
    'pwsh',
    'sh',
    'start',
    'windowsterminal',
    'wscript',
    'wt',
    'zsh',
  ])
  private static readonly scriptExtensions: ReadonlySet<string> = new Set(['.bat', '.cmd', '.ps1'])

  private constructor() {}

  /**
   * @need implementation: impl-environment-registry
   */
  public static readonly environment: Rule.RuleModule = {
    meta: {
      schema: [],
      messages: {
        access: '环境变量必须在 src/infrastructure/environment.ts 集中注册，按用途调用。',
      },
    },
    create(context: Rule.RuleContext): Rule.RuleListener {
      return {
        'MemberExpression[object.name="globalThis"], MemberExpression[object.name="global"], MemberExpression[object.type="MetaProperty"]'(
          node: Rule.Node,
        ): void {
          if (node.type !== 'MemberExpression') return
          const key: Option<string> = Option.fromNullable(
            getPropertyName(node, context.sourceCode.getScope(node)),
          )
          if (
            key.isSome() &&
            key.value === (node.object.type === 'MetaProperty' ? 'env' : 'process')
          )
            context.report({ node, messageId: 'access' })
        },
        'Identifier[name="process"]'(node: Rule.Node): void {
          if (node.type !== 'Identifier') return
          const local: Option<Scope.Variable> = Option.fromNullable(
            findVariable(context.sourceCode.getScope(node), 'process'),
          )
          if (local.isSome() && local.value.defs.length > 0) return
          const owner: Rule.Node = node.parent
          if (owner.type === 'MemberExpression') {
            if (owner.property === node && !owner.computed) {
              return
            }
            const key: Option<string> = Option.fromNullable(
              getPropertyName(owner, context.sourceCode.getScope(node)),
            )
            if (key.isSome() && key.value !== 'env') return
          }
          if (owner.type === 'Property' && owner.key === node && !owner.shorthand) return
          context.report({ node, messageId: 'access' })
        },
        'ImportDeclaration, ExportNamedDeclaration, ExportAllDeclaration, ImportExpression, CallExpression[callee.name="require"]'(
          node: Rule.Node,
        ): void {
          if (node.type === 'CallExpression') {
            const arg: Option<Parameters<Rule.RuleContext['sourceCode']['getScope']>[0]> =
              Option.fromUndefined(node.arguments[0])
            if (
              arg.isSome() &&
              arg.value.type === 'Literal' &&
              Option.fromNullable(arg.value.value).mapOr(
                false,
                (value: NonNullable<Literal['value']>): boolean =>
                  value === 'node:process' || value === 'process',
              )
            )
              context.report({ node, messageId: 'access' })
            return
          }
          if (
            node.type !== 'ImportDeclaration' &&
            node.type !== 'ExportNamedDeclaration' &&
            node.type !== 'ExportAllDeclaration' &&
            node.type !== 'ImportExpression'
          )
            return
          const source: Option<Node> = Option.fromNullable(node.source)
          if (source.isNone() || source.value.type !== 'Literal') return
          const value: Option<NonNullable<Literal['value']>> = Option.fromNullable(
            source.value.value,
          )
          if (value.isSome() && (value.value === 'node:process' || value.value === 'process'))
            context.report({ node, messageId: 'access' })
        },
      }
    },
  }

  public static readonly rule: Rule.RuleModule = {
    meta: {
      schema: [],
      messages: {
        access: '后台进程能力必须通过具名导入直接调用，禁止转交、动态加载或间接执行。',
        shell: '后台命令不得直接经过命令解释器或终端启动器。请直接调用工具的原生入口。',
        environment: '子进程环境必须使用 src/infrastructure/environment.ts 提供的具名配置。',
        options:
          '后台进程必须使用参数数组和显式 windowsHide: true；禁止 shell、detached 和不可静态确定的选项。',
      },
    },
    create: BackgroundProcess.listeners,
  }

  private static readonly typeOnly: z.ZodType = z.union([
    z.object({ importKind: z.literal('type') }),
    z.object({ exportKind: z.literal('type') }),
  ])

  private static listeners(this: void, context: Rule.RuleContext): Rule.RuleListener {
    return {
      'Property[key.name="file"], Property[key.value="file"]'(node: Rule.Node): void {
        if (
          node.type === 'Property' &&
          BackgroundProcess.shell(BackgroundProcess.value(context, node.value, node))
        )
          context.report({ node: node.value, messageId: 'shell' })
      },
      ImportDeclaration(node: Rule.Node): void {
        if (node.type !== 'ImportDeclaration') return
        const source: Option<string> = Option.fromNullable(node.source.value).flatMap(
          (value: NonNullable<Literal['value']>): Option<string> =>
            typeof value === 'string' ? Option.Some(value) : Option.None(),
        )
        if (source.isNone() || !BackgroundProcess.modules.has(source.value)) return
        if (BackgroundProcess.typeOnly.safeParse(node).success) return
        for (const specifier of node.specifiers) {
          if (BackgroundProcess.typeOnly.safeParse(specifier).success) continue
          if (
            specifier.type !== 'ImportSpecifier' ||
            specifier.imported.type !== 'Identifier' ||
            !BackgroundProcess.commands.has(specifier.imported.name)
          ) {
            context.report({ node: specifier, messageId: 'access' })
            continue
          }
          BackgroundProcess.checkReferences(
            context,
            context.sourceCode.getDeclaredVariables(specifier),
          )
        }
      },
      ImportExpression(node: Rule.Node): void {
        if (node.type !== 'ImportExpression') return
        const source: Option<string> = BackgroundProcess.value(context, node.source, node)
        if (source.isSome() && BackgroundProcess.modules.has(source.value))
          context.report({ node, messageId: 'access' })
      },
      CallExpression(node: Rule.Node): void {
        if (node.type !== 'CallExpression') return
        for (const arg of node.arguments) {
          if (arg.type !== 'Literal') continue
          const value: Option<NonNullable<Literal['value']>> = Option.fromNullable(arg.value)
          if (
            value.isSome() &&
            typeof value.value === 'string' &&
            BackgroundProcess.modules.has(value.value)
          ) {
            context.report({ node, messageId: 'access' })
            return
          }
        }
      },
      'MemberExpression[property.name="getBuiltinModule"], MemberExpression[property.value="getBuiltinModule"], Property[parent.type="ObjectPattern"][key.name="getBuiltinModule"], Property[parent.type="ObjectPattern"][key.value="getBuiltinModule"]'(
        node: Rule.Node,
      ): void {
        context.report({ node, messageId: 'access' })
      },
      'ExportNamedDeclaration, ExportAllDeclaration'(node: Rule.Node): void {
        if (node.type !== 'ExportNamedDeclaration' && node.type !== 'ExportAllDeclaration') return
        const source: Option<Literal> = Option.fromNullable(node.source)
        if (source.isNone()) return
        const value: Option<string> = Option.fromNullable(source.value.value).flatMap(
          (item: NonNullable<Literal['value']>): Option<string> =>
            typeof item === 'string' ? Option.Some(item) : Option.None(),
        )
        if (
          value.isSome() &&
          BackgroundProcess.modules.has(value.value) &&
          !BackgroundProcess.typeOnly.safeParse(node).success
        )
          context.report({ node, messageId: 'access' })
      },
    }
  }

  private static checkReferences(
    context: Rule.RuleContext,
    bindings: readonly Scope.Variable[],
  ): void {
    for (const binding of bindings) {
      for (const reference of binding.references) {
        BackgroundProcess.reference(context, reference)
      }
    }
  }

  private static value(
    context: Rule.RuleContext,
    expression: Node,
    node: Parameters<Rule.RuleContext['sourceCode']['getScope']>[0],
  ): Option<string> {
    return Option.fromNullable(getStringIfConstant(expression, context.sourceCode.getScope(node)))
  }

  private static shell(value: Option<string>): boolean {
    if (value.isNone()) return false
    const name: string = win32.basename(value.value).toLowerCase()
    const extension: string = win32.extname(name)
    return (
      BackgroundProcess.scriptExtensions.has(extension) ||
      BackgroundProcess.shells.has(win32.basename(name, extension))
    )
  }

  private static reference(context: Rule.RuleContext, reference: Scope.Reference): void {
    const identifier: Scope.Reference['identifier'] = reference.identifier
    if (identifier.type !== 'Identifier') {
      context.report({ node: identifier, messageId: 'access' })
      return
    }
    const call: Option<Parameters<Rule.RuleContext['sourceCode']['getScope']>[0]> =
      Option.fromUndefined(context.sourceCode.getAncestors(identifier).at(-1))
    if (call.isNone() || call.value.type !== 'CallExpression' || call.value.callee !== identifier) {
      context.report({ node: identifier, messageId: 'access' })
      return
    }
    const executable: Option<Node> = Option.fromUndefined(call.value.arguments[0])
    const args: Option<Node> = Option.fromUndefined(call.value.arguments[1])
    const options: Option<Node> = Option.fromUndefined(call.value.arguments[2])
    if (
      executable.isNone() ||
      executable.value.type === 'SpreadElement' ||
      args.isNone() ||
      args.value.type !== 'ArrayExpression' ||
      options.isNone() ||
      options.value.type !== 'ObjectExpression' ||
      !BackgroundProcess.hidden(options.value)
    ) {
      context.report({ node: call.value, messageId: 'options' })
      return
    }
    for (const property of options.value.properties) {
      if (property.type !== 'Property') continue
      const name: Option<string> = Option.fromNullable(getPropertyName(property))
      if (name.isNone() || name.value !== 'env') continue
      const value: Property['value'] = property.value
      if (
        value.type !== 'CallExpression' ||
        value.callee.type !== 'MemberExpression' ||
        value.callee.object.type !== 'Identifier' ||
        !BackgroundProcess.registered(context, value.callee.object)
      )
        context.report({ node: property, messageId: 'environment' })
    }
    if (BackgroundProcess.shell(BackgroundProcess.value(context, executable.value, identifier)))
      context.report({ node: executable.value, messageId: 'shell' })
  }

  private static registered(
    context: Rule.RuleContext,
    identifier: Parameters<Rule.RuleContext['sourceCode']['getScope']>[0],
  ): boolean {
    if (identifier.type !== 'Identifier') return false
    const variable: Option<Scope.Variable> = Option.fromNullable(
      findVariable(context.sourceCode.getScope(identifier), identifier.name),
    )
    const definition: Option<Scope.Definition> = variable.flatMap(
      (binding: Scope.Variable): Option<Scope.Definition> => Option.fromUndefined(binding.defs[0]),
    )
    if (definition.isNone() || definition.value.type !== 'ImportBinding') return false
    const binding: Scope.Definition = definition.value
    if (
      binding.node.type !== 'ImportSpecifier' ||
      binding.node.imported.type !== 'Identifier' ||
      binding.node.imported.name !== 'MakerEnvironment'
    )
      return false
    const source: Option<NonNullable<Literal['value']>> = Option.fromNullable(
      binding.parent.source.value,
    )
    if (source.isNone()) return false
    const target: string = resolve(dirname(context.filename), String(source.value))
    return (
      relative(context.cwd, target).replaceAll('\\', '/') === 'src/infrastructure/environment.ts'
    )
  }

  private static hidden(
    options: Parameters<Rule.RuleContext['sourceCode']['getScope']>[0],
  ): boolean {
    if (options.type !== 'ObjectExpression') return false
    let hidden: boolean = false
    for (const property of options.properties) {
      if (property.type !== 'Property' || property.computed || property.kind !== 'init')
        return false
      const key: Option<string> = Option.fromNullable(getPropertyName(property))
      if (
        key.isNone() ||
        key.value === '__proto__' ||
        key.value === 'shell' ||
        key.value === 'detached'
      )
        return false
      if (key.value === 'windowsHide') {
        if (hidden || property.value.type !== 'Literal') return false
        const value: Option<NonNullable<Literal['value']>> = Option.fromNullable(
          property.value.value,
        )
        if (value.isNone() || value.value !== true) return false
        hidden = true
      }
    }
    return hidden
  }
}
