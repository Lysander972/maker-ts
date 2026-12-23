import { extname, posix } from 'node:path'
import {
  getPropertyName,
  getStaticValue,
  READ,
  ReferenceTracker,
} from '@eslint-community/eslint-utils'
import ts from 'typescript'
import { Lang, parse } from '@ast-grep/napi'
import { Option } from 'effect'
import { z } from 'zod'
import esquery from 'esquery'
import { StaticExemptionTag, TypeScriptSource } from './TypeScriptSource.ts'
import { TypeScriptPrograms, type ESLintTypeSource } from './TypeScriptPrograms.ts'
import type { Rule, SgNode } from '@ast-grep/napi'
import type { Rule as ESLintRule, Scope } from 'eslint'
interface ReviewRange {
  readonly start: number
  readonly end: number
}

/** @anchor structural-rules */
interface FormatRule {
  id: string
  rule: Rule
  message: string
}

interface StyleFinding {
  readonly column: number
  readonly identity: string
  readonly line: number
}

enum StyleRule {
  Union = 'MK023 禁止新增联合类型或联合投影；可空使用 Option，有限值域直接使用枚举。',
  Catch = 'MK050 catch 的绑定使用显式 unknown；类型分派使用 if 链并在最终 else 原样重抛。',
  Unknown = 'MK048 unknown 只允许用于 catch 或已说明理由的外部输入边界。',
  Runtime = 'MK047 禁止以计算键、属性存在性或反射绕过静态结构；使用具名成员、显式判别或具名集合。',
}

export interface SourcePackage {
  readonly dependencies: readonly string[]
  readonly name: string
  readonly rootRelativePath: string
}

/**
 * @anchor java-style
 * @anchor structural-rules
 */
export class StructuralRules {
  private constructor() {}

  private static readonly regexRules: readonly FormatRule[] = [
    {
      id: 'MK035',
      rule: { kind: 'regex' },
      message: '禁止正则字面量；结构化解析优先，外部单行格式校验经 @format-exempt 登记。',
    },
    {
      id: 'MK036',
      rule: {
        any: [{ pattern: 'RegExp($$$ARGS)' }, { pattern: 'new RegExp($$$ARGS)' }],
      },
      message: '禁止构造正则匹配器；结构化解析优先，确需正则经 @format-exempt 登记。',
    },
  ]
  private static readonly repeatedSchema: Rule = {
    all: [
      {
        any: [
          { pattern: 'z.object($$$FIELDS)' },
          { pattern: 'z.strictObject($$$FIELDS)' },
          { pattern: 'z.looseObject($$$FIELDS)' },
        ],
      },
      {
        any: [
          {
            inside: {
              any: [
                { kind: 'for_statement' },
                { kind: 'for_in_statement' },
                { kind: 'while_statement' },
                { kind: 'do_statement' },
              ],
              field: 'body',
              stopBy: 'end',
            },
          },
          {
            inside: {
              all: [
                { kind: 'method_definition', has: { field: 'name', pattern: '$METHOD' } },
                {
                  inside: {
                    kind: 'class_declaration',
                    has: { field: 'name', pattern: '$OWNER' },
                    stopBy: 'end',
                  },
                },
                {
                  has: {
                    any: [
                      { pattern: '$OWNER.$METHOD($$$ARGS)' },
                      { pattern: 'this.$METHOD($$$ARGS)' },
                    ],
                    stopBy: 'end',
                  },
                },
              ],
              stopBy: 'end',
            },
          },
          {
            inside: {
              all: [
                {
                  kind: 'variable_declarator',
                  has: {
                    field: 'value',
                    any: [{ kind: 'arrow_function' }, { kind: 'function_expression' }],
                  },
                },
                { has: { field: 'name', pattern: '$FUNCTION' } },
                { has: { pattern: '$FUNCTION($$$ARGS)', stopBy: 'end' } },
              ],
              stopBy: 'end',
            },
          },
        ],
      },
    ],
  }

  /**
   * @anchor structural-rules
   * @anchor runtime-validation
   * @need implementation: impl-governance-checker
   */
  public static check(sourceFile: ts.SourceFile, implementation: boolean = true): string[] {
    const relativePath: string = sourceFile.fileName
    const root: SgNode = parse(
      relativePath.endsWith('.tsx') ? Lang.Tsx : Lang.TypeScript,
      sourceFile.text,
    ).root()
    const violations: string[] = root
      .findAll({ rule: StructuralRules.repeatedSchema })
      .map(
        (node: SgNode): string =>
          `${relativePath}:${String(node.range().start.line + 1)}:${String(node.range().start.column + 1)}: MK044 循环和直接递归中复用 Zod 对象 schema，将构造提到重复执行范围之外。`,
      )
    violations.push(...StructuralRules.fallbackViolations(sourceFile))
    if (!implementation) return violations
    const rules: FormatRule[] = [
      {
        id: 'MK026',
        rule: {
          kind: 'object_type',
          inside: { kind: 'type_annotation', stopBy: 'end' },
        },
        message: '对象结构必须具名 interface 声明，禁止内联抄写成员。',
      },
      {
        id: 'MK028',
        rule: {
          pattern: 'JSON.parse($$$ARGS)',
          not: {
            inside: {
              any: [
                { pattern: '$SCHEMA.parse($$$MORE)' },
                { pattern: '$SCHEMA.safeParse($$$MORE)' },
              ],
              stopBy: 'end',
            },
          },
        },
        message: 'JSON.parse 结果必须直接经 schema parse 校验。',
      },
      {
        id: 'MK029',
        rule: {
          any: [{ pattern: 'z.object($$$FIELDS)' }, { pattern: 'z.strictObject($$$FIELDS)' }],
          not: {
            inside: {
              any: [
                {
                  kind: 'variable_declarator',
                  has: { field: 'type', kind: 'type_annotation', stopBy: 'neighbor' },
                },
                {
                  kind: 'public_field_definition',
                  has: { field: 'type', kind: 'type_annotation', stopBy: 'neighbor' },
                },
              ],
              stopBy: 'end',
            },
          },
        },
        message: '对象 schema 必须挂在显式注解的声明上，对象结构必须落到具名契约。',
      },
    ]
    for (const rule of rules) {
      for (const node of root.findAll({ rule: rule.rule })) {
        violations.push(
          `${relativePath}:${String(node.range().start.line + 1)}:${String(node.range().start.column + 1)}: ${rule.id} ${rule.message}`,
        )
      }
    }
    const formatExemptRanges: readonly ReviewRange[] = StructuralRules.exemptRanges(
      sourceFile,
      StaticExemptionTag.Format,
    )
    const passthroughExemptRanges: readonly ReviewRange[] = StructuralRules.exemptRanges(
      sourceFile,
      StaticExemptionTag.Passthrough,
    )
    violations.push(...StructuralRules.regexViolationsFromRoot(sourceFile, root))
    violations.push(
      ...StructuralRules.semanticViolations(
        sourceFile,
        relativePath,
        formatExemptRanges,
        passthroughExemptRanges,
      ),
    )
    return violations
  }

  /**
   * @need implementation: impl-regex-scripts
   */
  public static regexViolations(sourceFile: ts.SourceFile): string[] {
    const root: SgNode = parse(
      sourceFile.fileName.endsWith('.tsx') ? Lang.Tsx : Lang.TypeScript,
      sourceFile.text,
    ).root()
    return StructuralRules.regexViolationsFromRoot(sourceFile, root)
  }

  private static regexViolationsFromRoot(sourceFile: ts.SourceFile, root: SgNode): string[] {
    const formatExemptRanges: readonly ReviewRange[] = StructuralRules.exemptRanges(
      sourceFile,
      StaticExemptionTag.Format,
    )
    const violations: string[] = []
    for (const rule of StructuralRules.regexRules) {
      for (const node of root.findAll({ rule: rule.rule })) {
        if (
          formatExemptRanges.some(
            (range: ReviewRange): boolean =>
              node.range().start.index >= range.start && node.range().start.index < range.end,
          )
        ) {
          continue
        }
        violations.push(
          sourceFile.fileName +
            ':' +
            String(node.range().start.line + 1) +
            ':' +
            String(node.range().start.column + 1) +
            ': ' +
            rule.id +
            ' ' +
            rule.message,
        )
      }
    }
    return violations
  }
  /**
   * @need implementation: impl-fallback
   */
  public static fallbackViolations(sourceFile: ts.SourceFile): string[] {
    const violations: string[] = []
    const report: (node: ts.Node, message: string) => void = (
      node: ts.Node,
      message: string,
    ): void => {
      const { line, character }: ts.LineAndCharacter = sourceFile.getLineAndCharacterOfPosition(
        node.getStart(sourceFile),
      )
      violations.push(
        `${sourceFile.fileName}:${String(line + 1)}:${String(character + 1)}: MK056 ${message}`,
      )
    }
    const fallbackTag: string = StaticExemptionTag.Fallback
    const visit: (node: ts.Node, remaining: number) => number = (
      node: ts.Node,
      remaining: number,
    ): number => {
      if (
        node.kind === ts.SyntaxKind.QuestionQuestionToken ||
        node.kind === ts.SyntaxKind.QuestionQuestionEqualsToken ||
        (ts.isCallExpression(node) &&
          ts.isPropertyAccessExpression(node.expression) &&
          ts.isIdentifier(node.expression.expression) &&
          node.expression.expression.text === 'Option' &&
          node.expression.name.text === 'getOrElse')
      ) {
        if (remaining === 0) report(node, '空值兜底须在所属方法声明逐处登记 @fallback 并说明理由。')
        let unused: number = Math.max(0, remaining - 1)
        ts.forEachChild(node, (child: ts.Node): void => {
          unused = visit(child, unused)
        })
        return unused
      }
      const newScope: boolean = ts.isFunctionLike(node)
      let available: number = newScope ? 0 : remaining
      const ownsFallbacks: boolean =
        ts.isFunctionDeclaration(node) ||
        ts.isMethodDeclaration(node) ||
        ts.isConstructorDeclaration(node) ||
        ts.isGetAccessorDeclaration(node) ||
        ts.isSetAccessorDeclaration(node)
      for (const tag of ts.getJSDocTags(node)) {
        if (tag.tagName.text !== fallbackTag) continue
        const reason: Option.Option<string> = Option.fromUndefinedOr(
          ts.getTextOfJSDocComment(tag.comment),
        )
        if (ownsFallbacks && Option.exists(reason, (text: string): boolean => text.length > 0)) {
          available += 1
        } else {
          report(tag, '@fallback 必须在所属方法声明上说明缺失条件和默认值的业务理由。')
        }
      }
      ts.forEachChild(node, (child: ts.Node): void => {
        available = visit(child, available)
      })
      if (newScope && available > 0)
        report(node, '@fallback 必须对应当前函数中实际使用的空值兜底。')
      return newScope ? remaining : available
    }
    visit(sourceFile, 0)
    return violations
  }
  private static semanticViolations(
    sourceFile: ts.SourceFile,
    relativePath: string,
    formatExemptRanges: readonly ReviewRange[],
    passthroughExemptRanges: readonly ReviewRange[],
  ): string[] {
    const containerNames: ReadonlySet<string> = new Set<string>([
      'Record',
      'Map',
      'ReadonlyMap',
      'WeakMap',
      'ReadonlyWeakMap',
    ])
    const contractMembers: Set<string> = new Set<string>()
    const methods: ts.MethodDeclaration[] = []
    const exempted: (node: ts.Node) => boolean = (node: ts.Node): boolean => {
      const start: number = node.getStart(sourceFile, true)
      return formatExemptRanges.some(
        (range: ReviewRange): boolean => start >= range.start && start < range.end,
      )
    }
    const report: (node: ts.Node, id: string, message: string) => void = (
      node: ts.Node,
      id: string,
      message: string,
    ): void => {
      violations.push(
        `${relativePath}:${String(sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).line + 1)}:${String(sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).character + 1)}: ${id} ${message}`,
      )
    }
    const violations: string[] = []
    const collectContracts: (node: ts.Node) => void = (node: ts.Node): void => {
      if (ts.isInterfaceDeclaration(node) || ts.isTypeLiteralNode(node)) {
        for (const member of node.members) {
          const name: Option.Option<ts.DeclarationName> = Option.fromUndefinedOr(member.name)
          if (Option.isSome(name) && ts.isIdentifier(name.value))
            contractMembers.add(name.value.text)
        }
      }
      if (ts.isClassDeclaration(node)) {
        const barrier: boolean = node.members.some((member: ts.ClassElement): boolean => {
          if (!ts.isConstructorDeclaration(member) && !ts.isPropertyDeclaration(member)) {
            return false
          }
          const privateMember: boolean =
            ts
              .getModifiers(member)
              ?.some(
                (modifier: ts.Modifier): boolean => modifier.kind === ts.SyntaxKind.PrivateKeyword,
              ) === true
          if (ts.isConstructorDeclaration(member)) {
            return (
              privateMember ||
              member.parameters.some(
                (parameter: ts.ParameterDeclaration): boolean =>
                  ts.isParameterPropertyDeclaration(parameter, member) &&
                  ts
                    .getModifiers(parameter)
                    ?.some(
                      (modifier: ts.Modifier): boolean =>
                        modifier.kind === ts.SyntaxKind.PrivateKeyword,
                    ) === true,
              )
            )
          }
          const staticMember: boolean =
            ts
              .getModifiers(member)
              ?.some(
                (modifier: ts.Modifier): boolean => modifier.kind === ts.SyntaxKind.StaticKeyword,
              ) === true
          return privateMember && !staticMember
        })
        if (!barrier) {
          report(
            node,
            'MK027',
            '类必须以私有构造器或私有实例成员维持名义屏障；同构类禁止结构兼容。',
          )
        }
      }
      if (ts.isMethodDeclaration(node)) {
        methods.push(node)
      }
    }
    const typeViolations: (node: ts.Node) => void = (node: ts.Node): void => {
      if (
        ts.isTypeReferenceNode(node) &&
        ts.isIdentifier(node.typeName) &&
        containerNames.has(node.typeName.text) &&
        !exempted(node)
      ) {
        const argumentsList: Option.Option<readonly ts.TypeNode[]> = Option.fromUndefinedOr(
          node.typeArguments,
        )
        for (const argument of Option.toArray(argumentsList).flat()) {
          if (
            StructuralRules.isOpaque(argument) ||
            (ts.isTypeReferenceNode(argument) &&
              ts.isIdentifier(argument.typeName) &&
              containerNames.has(argument.typeName.text))
          ) {
            report(
              node,
              'MK032',
              'KV 容器禁止携带混沌类型参数或嵌套裸 KV；真字典用原始或具名键值，收窄入口使用 @format-exempt 豁免标签。',
            )
            break
          }
        }
      }
      if (
        ts.isIndexSignatureDeclaration(node) &&
        StructuralRules.isOpaque(node.type) &&
        !exempted(node)
      ) {
        report(node, 'MK032', '索引签名禁止混沌值类型；外部输入收窄入口经 @format-exempt 登记。')
      }
      if (ts.isTypeAliasDeclaration(node))
        report(
          node,
          'MK033',
          '禁止 type 类型别名；有限值域使用 enum，对象契约使用 interface，行为使用 class。',
        )
      if (node.kind === ts.SyntaxKind.AnyKeyword)
        report(node, 'MK038', '禁止 any；输入边界使用具名 schema 收窄，内部使用明确类型。')
      if (
        ts.isConditionalTypeNode(node) ||
        ts.isInferTypeNode(node) ||
        ts.isMappedTypeNode(node) ||
        ts.isTemplateLiteralTypeNode(node)
      )
        report(node, 'MK039', '禁止动态类型计算；声明具名 interface、enum 或 class。')
    }
    const boundaryTags: ReadonlySet<string> = new Set([
      StaticExemptionTag.ExternalInput,
      StaticExemptionTag.ModulePath,
    ])
    const registeredTags: z.ZodType<StaticExemptionTag> = z.enum(StaticExemptionTag)
    const collect: (node: ts.Node) => void = (node: ts.Node): void => {
      for (const tag of ts.getJSDocTags(node)) {
        const name: string = tag.tagName.text
        if (name.endsWith('-exempt') && !registeredTags.safeParse(name).success)
          report(tag, 'MK049', '静态检查豁免标签必须在 StaticExemptionTag 登记。')
        if (
          boundaryTags.has(name) &&
          (Option.isNone(Option.fromUndefinedOr(tag.comment)) || !ts.isFunctionLike(node))
        )
          report(tag, 'MK049', '外部输入豁免应标记到具体边界声明并说明输入来源。')
      }
      collectContracts(node)
      typeViolations(node)
      ts.forEachChild(node, collect)
    }
    collect(sourceFile)
    for (const method of methods) {
      if (!ts.isIdentifier(method.name)) {
        continue
      }
      const name: string = method.name.text
      const declaredModifiers: Option.Option<ts.NodeArray<ts.ModifierLike>> =
        Option.fromUndefinedOr(method.modifiers)
      const override: boolean =
        Option.exists(declaredModifiers, (modifiers: ts.NodeArray<ts.ModifierLike>): boolean =>
          modifiers.some(
            (modifier: ts.ModifierLike): boolean => modifier.kind === ts.SyntaxKind.OverrideKeyword,
          ),
        ) || contractMembers.has(name)
      if (override) {
        continue
      }
      const body: Option.Option<readonly ts.Statement[]> = Option.map(
        Option.fromNullishOr(method.body),
        (block: ts.Block): readonly ts.Statement[] => block.statements,
      )
      const single: Option.Option<ts.Statement> = Option.flatMap(
        body,
        (statements: readonly ts.Statement[]): Option.Option<ts.Statement> =>
          statements.length === 1 ? Option.fromNullishOr(statements[0]) : Option.none(),
      )
      const forwarded: boolean = Option.exists(
        Option.flatMap(single, (statement: ts.Statement): Option.Option<ts.Expression> =>
          ts.isReturnStatement(statement)
            ? Option.fromNullishOr(statement.expression)
            : ts.isExpressionStatement(statement)
              ? Option.some(statement.expression)
              : Option.none(),
        ),
        (expression: ts.Expression): boolean =>
          StructuralRules.isPassthroughForward(expression, method) &&
          !passthroughExemptRanges.some((range: ReviewRange): boolean => {
            const start: number = method.getStart(sourceFile, true)
            return start >= range.start && start < range.end
          }),
      )
      if (forwarded) {
        report(
          method,
          'MK030',
          '纯转发壳必须消除：零加工转发没有承载行为；确需保留时使用方法级 @passthrough-exempt 理由标签。',
        )
      }
    }
    return violations
  }

  private static isPassthroughForward(
    expression: ts.Expression,
    method: ts.MethodDeclaration,
  ): boolean {
    let call: ts.Expression = expression
    while (ts.isAwaitExpression(call) || ts.isParenthesizedExpression(call)) {
      call = call.expression
    }
    if (
      !ts.isCallExpression(call) ||
      !ts.isPropertyAccessExpression(call.expression) ||
      !StructuralRules.isPlainReceiver(call.expression.expression)
    ) {
      return false
    }
    const parameterNames: ReadonlySet<string> = new Set<string>(
      method.parameters
        .map((parameter: ts.ParameterDeclaration): string =>
          ts.isIdentifier(parameter.name) ? parameter.name.text : '',
        )
        .filter((parameterName: string): boolean => parameterName !== ''),
    )
    return (
      call.arguments.length === method.parameters.length &&
      call.arguments.every(
        (argument: ts.Expression): boolean =>
          ts.isIdentifier(argument) && parameterNames.has(argument.text),
      )
    )
  }

  private static isPlainReceiver(receiver: ts.Expression): boolean {
    if (ts.isParenthesizedExpression(receiver) || ts.isPropertyAccessExpression(receiver)) {
      return StructuralRules.isPlainReceiver(receiver.expression)
    }
    return ts.isIdentifier(receiver) || receiver.kind === ts.SyntaxKind.ThisKeyword
  }

  private static isOpaque(node: ts.TypeNode): boolean {
    if (
      node.kind === ts.SyntaxKind.AnyKeyword ||
      node.kind === ts.SyntaxKind.UnknownKeyword ||
      node.kind === ts.SyntaxKind.ObjectKeyword
    ) {
      return true
    }
    if (ts.isUnionTypeNode(node)) {
      return node.types.some((member: ts.TypeNode): boolean => StructuralRules.isOpaque(member))
    }
    return false
  }

  private static isDocHost(node: ts.Node): boolean {
    return (
      ts.isClassDeclaration(node) ||
      ts.isInterfaceDeclaration(node) ||
      ts.isEnumDeclaration(node) ||
      ts.isTypeAliasDeclaration(node) ||
      ts.isMethodSignature(node) ||
      ts.isConstructorDeclaration(node) ||
      ((ts.isMethodDeclaration(node) ||
        ts.isGetAccessorDeclaration(node) ||
        ts.isSetAccessorDeclaration(node)) &&
        !ts.isObjectLiteralExpression(node.parent)) ||
      (ts.isFunctionDeclaration(node) && ts.isSourceFile(node.parent))
    )
  }

  /** @anchor format-exemption */
  public static exemptRanges(sourceFile: ts.SourceFile, tagName: string): readonly ReviewRange[] {
    const ranges: ReviewRange[] = []
    const visit: (node: ts.Node) => void = (node: ts.Node): void => {
      if (
        StructuralRules.isDocHost(node) &&
        ts
          .getJSDocTags(node)
          .some(
            (tag: ts.JSDocTag): boolean =>
              tag.tagName.text === tagName && Option.isSome(Option.fromUndefinedOr(tag.comment)),
          )
      ) {
        ranges.push({ start: node.getStart(sourceFile, true), end: node.end })
      }
      ts.forEachChild(node, visit)
    }
    visit(sourceFile)
    return ranges
  }
}

export class RegexConfigurationRules {
  private constructor() {}

  public static readonly lintTestRegex: ESLintRule.RuleModule = {
    create(context: ESLintRule.RuleContext): ESLintRule.RuleListener {
      const { Property: _configuration, ...syntax }: ESLintRule.RuleListener =
        RegexConfigurationRules.lintRegex.create(context)
      return syntax
    },
  }

  /** @anchor format-exemption */
  public static readonly lintRegex: ESLintRule.RuleModule = {
    create(context: ESLintRule.RuleContext): ESLintRule.RuleListener {
      return {
        'Program:exit'(): void {
          const tracker: ReferenceTracker = new ReferenceTracker(
            context.sourceCode.getScope(context.sourceCode.ast),
          )
          for (const reference of tracker.iterateGlobalReferences({
            RegExp: { [READ]: true },
          })) {
            context.report({ node: reference.node, message: '正则必须逐处说明豁免理由。' })
          }
        },
        Literal(node: ESLintRule.Node): void {
          if (node.type === 'Literal' && node.value instanceof RegExp) {
            context.report({ node, message: '正则必须逐处说明豁免理由。' })
          }
        },
        Property(node: ESLintRule.Node): void {
          if (node.type !== 'Property' || node.parent.type !== 'ObjectExpression') return
          const scope: Scope.Scope = context.sourceCode.getScope(node)
          const key: ReturnType<typeof getPropertyName> = getPropertyName(node, scope)
          const value: z.ZodSafeParseResult<string> = z
            .string()
            .safeParse(getStaticValue(node.value, scope)?.value)
          if (
            value.success &&
            (key === 'regex' ||
              (key === 'selector' &&
                RegexConfigurationRules.selectorUsesRegex(esquery.parse(value.data))))
          ) {
            context.report({ node, message: 'Lint 配置使用正则必须逐处说明豁免理由。' })
          }
        },
      }
    },
  }

  private static selectorUsesRegex(this: void, selector: esquery.Selector): boolean {
    if (
      selector.type === 'compound' ||
      selector.type === 'not' ||
      selector.type === 'matches' ||
      selector.type === 'has'
    )
      return selector.selectors.some(RegexConfigurationRules.selectorUsesRegex)
    if (
      selector.type === 'child' ||
      selector.type === 'descendant' ||
      selector.type === 'adjacent' ||
      selector.type === 'sibling'
    ) {
      return (
        RegexConfigurationRules.selectorUsesRegex(selector.left) ||
        RegexConfigurationRules.selectorUsesRegex(selector.right)
      )
    }
    return selector.type === 'attribute' && selector.value?.type === 'regexp'
  }
}

export class ModuleImportRules {
  private constructor() {}

  /** @anchor import-style-contract */
  public static checkImports(
    sourceFile: ts.SourceFile,
    packages: readonly SourcePackage[],
  ): string[] {
    const relativePath: string = sourceFile.fileName
    const ordered: readonly SourcePackage[] = [...packages].sort(
      (left: SourcePackage, right: SourcePackage): number =>
        right.rootRelativePath.length - left.rootRelativePath.length,
    )
    const owner: (candidate: string) => Option.Option<SourcePackage> = (
      candidate: string,
    ): Option.Option<SourcePackage> =>
      Option.fromUndefinedOr(
        ordered.find(
          (entry: SourcePackage): boolean =>
            entry.rootRelativePath === '.' ||
            candidate === entry.rootRelativePath ||
            candidate.startsWith(entry.rootRelativePath + '/'),
        ),
      )
    const sourceOwner: Option.Option<SourcePackage> = owner(relativePath)
    const violations: string[] = []
    const check: (node: ts.Node, specifier: string) => void = (
      node: ts.Node,
      specifier: string,
    ): void => {
      if (Option.isNone(sourceOwner)) return
      if (specifier.startsWith('.')) {
        const targetRelativePath: string = posix.normalize(
          posix.join(posix.dirname(relativePath), specifier),
        )
        const targetOwner: Option.Option<SourcePackage> = owner(targetRelativePath)
        if (
          Option.isSome(targetOwner) &&
          targetOwner.value.rootRelativePath !== sourceOwner.value.rootRelativePath
        )
          violations.push(
            `${relativePath}:${String(sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).line + 1)}:${String(sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).character + 1)}: MK041 跨包 import 必须使用目标包 exports：${specifier} -> ${targetOwner.value.name}`,
          )
        return
      }
      const targetOwner: Option.Option<SourcePackage> = Option.fromUndefinedOr(
        ordered.find((entry: SourcePackage): boolean =>
          ModuleImportRules.matchesPackage(specifier, entry.name),
        ),
      )
      if (Option.isNone(targetOwner)) return
      if (targetOwner.value.rootRelativePath === sourceOwner.value.rootRelativePath)
        violations.push(
          `${relativePath}:${String(sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).line + 1)}:${String(sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).character + 1)}: MK041 包内 import 必须使用相对路径：${specifier}`,
        )
      else if (!sourceOwner.value.dependencies.includes(targetOwner.value.name))
        violations.push(
          `${relativePath}:${String(sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).line + 1)}:${String(sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).character + 1)}: MK041 跨包 import 必须在来源包声明直接依赖：${targetOwner.value.name}`,
        )
    }
    const visit: (node: ts.Node) => void = (node: ts.Node): void => {
      if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) {
        const specifier: Option.Option<ts.Expression> = Option.fromUndefinedOr(node.moduleSpecifier)
        if (Option.isSome(specifier) && ts.isStringLiteral(specifier.value))
          check(specifier.value, specifier.value.text)
      }
      if (
        ts.isImportTypeNode(node) &&
        ts.isLiteralTypeNode(node.argument) &&
        ts.isStringLiteral(node.argument.literal)
      )
        check(node.argument, node.argument.literal.text)
      if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword) {
        const dynamicSpecifier: Option.Option<ts.Expression> = Option.fromUndefinedOr(
          node.arguments[0],
        )
        if (Option.isSome(dynamicSpecifier) && ts.isStringLiteral(dynamicSpecifier.value))
          check(dynamicSpecifier.value, dynamicSpecifier.value.text)
      }
      ts.forEachChild(node, visit)
    }
    visit(sourceFile)
    return violations
  }

  private static matchesPackage(specifier: string, name: string): boolean {
    const prefix: string = name.endsWith(':') ? name : name + '/'
    return specifier === name || specifier.startsWith(prefix)
  }
}

export class UnionTypeRules {
  private constructor() {}

  /** @anchor static-style-ratchet */
  public static checkUnions(sourceFile: ts.SourceFile, baseline: string): string[] {
    return UnionTypeRules.check(sourceFile, baseline, StyleRule.Union)
  }

  public static checkBoundaries(sourceFile: ts.SourceFile, baseline: string): string[] {
    return [StyleRule.Runtime, StyleRule.Unknown, StyleRule.Catch].flatMap(
      (rule: StyleRule): string[] => UnionTypeRules.check(sourceFile, baseline, rule),
    )
  }

  private static check(sourceFile: ts.SourceFile, baseline: string, rule: StyleRule): string[] {
    if (sourceFile.text === baseline) return []
    const relativePath: string = sourceFile.fileName
    const previous: Map<string, number> = new Map()
    for (const finding of UnionTypeRules.findings(
      TypeScriptSource.parse(baseline, relativePath),
      rule,
    )) {
      const count: Option.Option<number> = Option.fromUndefinedOr(previous.get(finding.identity))
      previous.set(finding.identity, Option.isSome(count) ? count.value + 1 : 1)
    }
    const violations: string[] = []
    for (const finding of UnionTypeRules.findings(sourceFile, rule)) {
      const count: Option.Option<number> = Option.fromUndefinedOr(previous.get(finding.identity))
      if (Option.isSome(count) && count.value > 0) {
        previous.set(finding.identity, count.value - 1)
      } else {
        violations.push(
          `${relativePath}:${String(finding.line)}:${String(finding.column)}: ${rule}`,
        )
      }
    }
    return violations
  }

  private static findings(sourceFile: ts.SourceFile, rule: StyleRule): readonly StyleFinding[] {
    const findings: StyleFinding[] = []
    const printer: ts.Printer = ts.createPrinter({ removeComments: true })
    const scope: string[] = []
    const externalInputs: readonly ReviewRange[] =
      rule === StyleRule.Unknown
        ? StructuralRules.exemptRanges(sourceFile, StaticExemptionTag.ExternalInput)
        : []
    const moduleBoundaries: readonly ReviewRange[] =
      rule === StyleRule.Runtime
        ? StructuralRules.exemptRanges(sourceFile, StaticExemptionTag.ModulePath)
        : []
    const visit: (node: ts.Node) => void = (node: ts.Node): void => {
      const name: Option.Option<ts.DeclarationName> =
        ts.isDeclarationStatement(node) ||
        ts.isFunctionLike(node) ||
        ts.isClassExpression(node) ||
        ts.isVariableDeclaration(node) ||
        ts.isBindingElement(node)
          ? Option.fromUndefinedOr(ts.getNameOfDeclaration(node))
          : UnionTypeRules.memberName(node)
      if (Option.isSome(name)) {
        scope.push(
          String(node.kind) +
            ':' +
            printer.printNode(ts.EmitHint.Unspecified, name.value, sourceFile),
        )
      }
      if (rule === StyleRule.Union && ts.isUnionTypeNode(node)) {
        const members: readonly string[] = node.types
          .map((member: ts.TypeNode): string =>
            printer.printNode(ts.EmitHint.Unspecified, member, sourceFile),
          )
          .sort((left: string, right: string): number => left.localeCompare(right))
        findings.push({
          identity: JSON.stringify([scope, node.parent.kind, members]),
          line: sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).line + 1,
          column: sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).character + 1,
        })
      }
      if (
        rule === StyleRule.Union
          ? UnionTypeRules.isUnionProjection(node)
          : rule === StyleRule.Runtime
            ? UnionTypeRules.isRuntimeReflection(node, sourceFile, moduleBoundaries)
            : rule === StyleRule.Catch
              ? ts.isCatchClause(node) && UnionTypeRules.violatesCatch(node)
              : node.kind === ts.SyntaxKind.UnknownKeyword &&
                !UnionTypeRules.isRejectionBinding(node) &&
                !externalInputs.some(
                  (range: ReviewRange): boolean => node.pos >= range.start && node.end <= range.end,
                )
      ) {
        findings.push({
          identity: JSON.stringify([
            scope,
            node.parent.kind,
            printer.printNode(ts.EmitHint.Unspecified, node, sourceFile),
          ]),
          line: sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).line + 1,
          column: sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).character + 1,
        })
      }
      ts.forEachChild(node, visit)
      if (Option.isSome(name)) scope.pop()
    }
    visit(sourceFile)
    return findings
  }

  private static memberName(node: ts.Node): Option.Option<ts.DeclarationName> {
    if (
      ts.isPropertyDeclaration(node) ||
      ts.isPropertySignature(node) ||
      ts.isParameter(node) ||
      ts.isTypeParameterDeclaration(node)
    )
      return Option.fromUndefinedOr(ts.getNameOfDeclaration(node))
    return Option.none()
  }

  private static isRejectionBinding(node: ts.Node): boolean {
    const parameter: ts.Node = node.parent
    if (ts.isVariableDeclaration(parameter)) return ts.isCatchClause(parameter.parent)
    if (!ts.isParameter(parameter)) return false
    const callback: ts.Node = parameter.parent
    const call: ts.Node = callback.parent
    if (
      (!ts.isArrowFunction(callback) && !ts.isFunctionExpression(callback)) ||
      !ts.isCallExpression(call) ||
      !ts.isPropertyAccessExpression(call.expression) ||
      callback.parameters[0] !== parameter
    )
      return false
    return (
      (call.expression.name.text === 'catch' && call.arguments[0] === callback) ||
      (call.expression.name.text === 'then' && call.arguments[1] === callback)
    )
  }

  private static violatesCatch(clause: ts.CatchClause): boolean {
    const binding: Option.Option<ts.VariableDeclaration> = Option.fromUndefinedOr(
      clause.variableDeclaration,
    )
    if (Option.isNone(binding)) return false
    const { name, type }: ts.VariableDeclaration = binding.value
    if (!ts.isIdentifier(name) || type?.kind !== ts.SyntaxKind.UnknownKeyword) return true
    const branches: readonly ts.IfStatement[] = clause.block.statements.filter(ts.isIfStatement)
    if (branches.length === 0) return false
    if (branches.length !== 1 || clause.block.statements.length !== 1) return true
    let current: ts.IfStatement = Option.getOrThrow(Option.fromUndefinedOr(branches[0]))
    for (;;) {
      if (!UnionTypeRules.matchesException(current.expression, name.text)) return true
      const otherwise: Option.Option<ts.Statement> = Option.fromUndefinedOr(current.elseStatement)
      if (Option.isNone(otherwise)) return true
      if (ts.isIfStatement(otherwise.value)) {
        current = otherwise.value
      } else {
        if (!ts.isBlock(otherwise.value) || otherwise.value.statements.length !== 1) return true
        const rethrow: ts.Statement = Option.getOrThrow(
          Option.fromUndefinedOr(otherwise.value.statements[0]),
        )
        return (
          !ts.isThrowStatement(rethrow) ||
          !ts.isIdentifier(rethrow.expression) ||
          rethrow.expression.text !== name.text
        )
      }
    }
  }

  private static matchesException(expression: ts.Expression, binding: string): boolean {
    const value: ts.Expression = UnionTypeRules.memberExpression(expression)
    if (!ts.isBinaryExpression(value)) return false
    const subject: ts.Expression = UnionTypeRules.memberExpression(value.left)
    return (
      value.operatorToken.kind === ts.SyntaxKind.InstanceOfKeyword &&
      ts.isIdentifier(subject) &&
      subject.text === binding
    )
  }

  private static isUnionProjection(node: ts.Node): boolean {
    if (ts.isTemplateLiteralTypeNode(node)) return true
    if (!ts.isIndexedAccessTypeNode(node)) return false
    let index: ts.TypeNode = node.indexType
    while (ts.isParenthesizedTypeNode(index)) index = index.type
    return (
      !ts.isLiteralTypeNode(index) ||
      (!ts.isStringLiteral(index.literal) && !ts.isNumericLiteral(index.literal))
    )
  }

  private static readonly objectReflection: ReadonlySet<string> = new Set([
    'hasOwn',
    'keys',
    'entries',
    'values',
    'getOwnPropertyDescriptor',
    'getOwnPropertyDescriptors',
    'getOwnPropertyNames',
    'getOwnPropertySymbols',
    'getPrototypeOf',
    'setPrototypeOf',
    'defineProperty',
    'defineProperties',
  ])

  public static readonly listSubscript: ESLintRule.RuleModule = {
    meta: { schema: [] },
    create(context: ESLintRule.RuleContext): ESLintRule.RuleListener {
      const { program, source }: ESLintTypeSource = TypeScriptPrograms.fromParser(context)
      const checker: ts.TypeChecker = program.getTypeChecker()
      const visit: (node: ts.Node) => void = (node: ts.Node): void => {
        if (ts.isElementAccessExpression(node)) {
          const key: ts.Expression = UnionTypeRules.memberExpression(node.argumentExpression)
          const type: ts.Type = checker.getTypeAtLocation(node.argumentExpression)
          if (
            !UnionTypeRules.isProtocolKey(key) &&
            (ts.isNumericLiteral(key) || UnionTypeRules.isNumericIndex(type, checker)) &&
            !UnionTypeRules.isList(
              ts.isOptionalChain(node)
                ? checker.getNonNullableType(checker.getTypeAtLocation(node.expression))
                : checker.getTypeAtLocation(node.expression),
              program,
            )
          ) {
            const position: ts.LineAndCharacter = source.getLineAndCharacterOfPosition(
              node.getStart(source),
            )
            context.report({
              loc: { line: position.line + 1, column: position.character },
              message: 'MK047 数值下标只用于列表。字典请使用 Map 或 ReadonlyMap。',
            })
          }
        }
        ts.forEachChild(node, visit)
      }
      return {
        Program(): void {
          visit(source)
        },
      }
    },
  }

  private static isNumericIndex(type: ts.Type, checker: ts.TypeChecker): boolean {
    return (
      (type.flags & (ts.TypeFlags.Any | ts.TypeFlags.Never)) === 0 &&
      checker.isTypeAssignableTo(type, checker.getNumberType())
    )
  }

  private static readonly binaryLists: ReadonlySet<string> = new Set([
    'Int8Array',
    'Uint8Array',
    'Uint8ClampedArray',
    'Int16Array',
    'Uint16Array',
    'Int32Array',
    'Uint32Array',
    'Float16Array',
    'Float32Array',
    'Float64Array',
    'BigInt64Array',
    'BigUint64Array',
  ])

  private static isList(type: ts.Type, program: ts.Program): boolean {
    const checker: ts.TypeChecker = program.getTypeChecker()
    const constraint: Option.Option<ts.Type> = Option.fromUndefinedOr(
      checker.getBaseConstraintOfType(type),
    )
    if (Option.isSome(constraint) && constraint.value !== type)
      return UnionTypeRules.isList(constraint.value, program)
    if (type.isUnion())
      return type.types.every((member: ts.Type): boolean => UnionTypeRules.isList(member, program))
    if (type.isIntersection())
      return type.types.some((member: ts.Type): boolean => UnionTypeRules.isList(member, program))
    if (checker.isArrayType(type) || checker.isTupleType(type)) return true
    const symbol: Option.Option<ts.Symbol> = Option.fromUndefinedOr(type.getSymbol())
    if (Option.isNone(symbol)) return false
    if (
      UnionTypeRules.binaryLists.has(symbol.value.name) &&
      symbol.value.declarations?.some((node: ts.Declaration): boolean =>
        program.isSourceFileDefaultLibrary(node.getSourceFile()),
      ) === true
    )
      return true
    const declared: ts.Type = checker.getDeclaredTypeOfSymbol(symbol.value)
    return (
      declared.isClassOrInterface() &&
      checker
        .getBaseTypes(declared)
        .some((base: ts.Type): boolean => UnionTypeRules.isList(base, program))
    )
  }

  /**
   * 仅允许由生成资源表声明的静态键，局部同名变量仍受 MK047 约束。
   * @need implementation: impl-author-projection
   */
  private static isAssetReference(
    node: ts.ElementAccessExpression,
    checker: ts.TypeChecker,
  ): boolean {
    if (!ts.isStringLiteral(node.argumentExpression) || !ts.isIdentifier(node.expression))
      return false
    const declaration: Option.Option<ts.Declaration> = Option.fromUndefinedOr(
      checker.getSymbolAtLocation(node.expression)?.declarations?.[0],
    )
    if (
      Option.isNone(declaration) ||
      !ts.isImportSpecifier(declaration.value) ||
      TypeScriptSource.importedName(declaration.value) !== 'assets'
    )
      return false
    const specifier: ts.Expression = declaration.value.parent.parent.parent.moduleSpecifier
    return ts.isStringLiteral(specifier) && specifier.text === 'maker/assets'
  }
  /**
   * 外部字典只在接收原始参数的函数内枚举，嵌套回调不能沿用外层登记。
   * @need implementation: impl-governance-checker
   */
  private static inputEntries(node: ts.PropertyAccessExpression, source: ts.SourceFile): boolean {
    const call: ts.Node = node.parent
    if (node.name.text !== 'entries' || !ts.isCallExpression(call) || call.expression !== node)
      return false
    const input: Option.Option<ts.Expression> = Option.fromUndefinedOr(call.arguments.at(0))
    if (Option.isNone(input) || !ts.isIdentifier(input.value)) return false
    const owner: Option.Option<ts.Node> = Option.fromUndefinedOr(
      ts.findAncestor(node, ts.isFunctionLike),
    )
    if (Option.isNone(owner) || !ts.isFunctionLike(owner.value)) return false
    const parameter: Option.Option<ts.Declaration> = Option.fromUndefinedOr(
      TypeScriptPrograms.singleSource(source).getSymbolAtLocation(input.value)?.valueDeclaration,
    )
    if (
      Option.isNone(parameter) ||
      !ts.isParameter(parameter.value) ||
      parameter.value.parent !== owner.value ||
      parameter.value.type?.kind !== ts.SyntaxKind.UnknownKeyword
    )
      return false
    const external: string = StaticExemptionTag.ExternalInput
    return ts
      .getJSDocTags(owner.value)
      .some(
        (tag: ts.JSDocTag): boolean =>
          tag.tagName.text === external &&
          Option.exists(
            Option.fromUndefinedOr(ts.getTextOfJSDocComment(tag.comment)),
            (text: string): boolean => text.trim().length > 0,
          ),
      )
  }
  /** @fallback 解构未重命名时，属性名与绑定名相同。 */
  private static isRuntimeReflection(
    node: ts.Node,
    sourceFile: ts.SourceFile,
    moduleBoundaries: readonly ReviewRange[],
  ): boolean {
    if (ts.isForInStatement(node) || ts.isDeleteExpression(node)) return true
    if (ts.isBinaryExpression(node))
      return (
        node.operatorToken.kind === ts.SyntaxKind.InKeyword ||
        UnionTypeRules.checksMemberPresence(node)
      )
    if (ts.isElementAccessExpression(node)) {
      const key: ts.Expression = UnionTypeRules.memberExpression(node.argumentExpression)
      if (ts.isNumericLiteral(key) || UnionTypeRules.isProtocolKey(key)) return false
      const checker: ts.TypeChecker = TypeScriptPrograms.singleSource(sourceFile)
      if (UnionTypeRules.isAssetReference(node, checker)) return false
      return !UnionTypeRules.isNumericIndex(
        checker.getTypeAtLocation(node.argumentExpression),
        checker,
      )
    }
    if (ts.isComputedPropertyName(node))
      return (
        !UnionTypeRules.isProtocolKey(UnionTypeRules.memberExpression(node.expression)) &&
        !UnionTypeRules.isReferenceTrackerKey(node.expression, sourceFile)
      )
    if (ts.isPropertyAccessExpression(node)) {
      const name: string = node.name.text
      return (
        ['hasOwnProperty', 'propertyIsEnumerable', 'isPrototypeOf', '__proto__'].includes(name) ||
        (UnionTypeRules.objectReflection.has(name) &&
          UnionTypeRules.isObjectConstructor(UnionTypeRules.memberExpression(node.expression)) &&
          !UnionTypeRules.inputEntries(node, sourceFile))
      )
    }
    if (ts.isBindingElement(node) && ts.isObjectBindingPattern(node.parent)) {
      const binding: ts.Node = node.parent.parent
      const name: ts.Node = Option.getOrElse(
        Option.fromUndefinedOr(node.propertyName),
        (): ts.Node => node.name,
      )
      return (
        (ts.isIdentifier(name) || ts.isStringLiteralLike(name)) &&
        UnionTypeRules.objectReflection.has(name.text) &&
        ts.isVariableDeclaration(binding) &&
        Option.exists(
          Option.fromUndefinedOr(binding.initializer),
          (initializer: ts.Expression): boolean =>
            UnionTypeRules.isObjectConstructor(UnionTypeRules.memberExpression(initializer)),
        )
      )
    }
    return (
      ts.isCallExpression(node) &&
      node.expression.kind === ts.SyntaxKind.ImportKeyword &&
      !moduleBoundaries.some(
        (range: ReviewRange): boolean => node.pos >= range.start && node.end <= range.end,
      ) &&
      Option.exists(
        Option.fromUndefinedOr(node.arguments[0]),
        (argument: ts.Expression): boolean =>
          !ts.isStringLiteralLike(UnionTypeRules.memberExpression(argument)),
      )
    )
  }

  private static checksMemberPresence(node: ts.BinaryExpression): boolean {
    if (
      ![
        ts.SyntaxKind.EqualsEqualsToken,
        ts.SyntaxKind.EqualsEqualsEqualsToken,
        ts.SyntaxKind.ExclamationEqualsToken,
        ts.SyntaxKind.ExclamationEqualsEqualsToken,
      ].includes(node.operatorToken.kind)
    )
      return false
    const operands: readonly ts.Expression[] = [node.left, node.right].map(
      UnionTypeRules.memberExpression,
    )
    const capability: boolean = operands.some(
      (operand: ts.Expression): boolean =>
        ts.isStringLiteralLike(operand) && ['undefined', 'function'].includes(operand.text),
    )
    return operands.some((operand: ts.Expression): boolean => {
      if (ts.isTypeOfExpression(operand)) {
        const value: ts.Expression = UnionTypeRules.memberExpression(operand.expression)
        return (
          capability &&
          (ts.isPropertyAccessExpression(value) || ts.isElementAccessExpression(value))
        )
      }
      return false
    })
  }

  private static memberExpression(this: void, expression: ts.Expression): ts.Expression {
    let value: ts.Expression = expression
    while (
      ts.isParenthesizedExpression(value) ||
      ts.isAsExpression(value) ||
      ts.isTypeAssertionExpression(value) ||
      ts.isNonNullExpression(value) ||
      ts.isSatisfiesExpression(value)
    )
      value = value.expression
    return value
  }

  private static isReferenceTrackerKey(key: ts.Expression, source: ts.SourceFile): boolean {
    if (!ts.isIdentifier(key) || !['READ', 'CALL'].includes(key.text)) return false
    return source.statements.some(
      (statement: ts.Statement): boolean =>
        ts.isImportDeclaration(statement) &&
        ts.isStringLiteral(statement.moduleSpecifier) &&
        statement.moduleSpecifier.text === '@eslint-community/eslint-utils' &&
        Option.exists(
          Option.fromUndefinedOr(statement.importClause?.namedBindings),
          (bindings: ts.NamedImportBindings): boolean =>
            ts.isNamedImports(bindings) &&
            bindings.elements.some(
              (item: ts.ImportSpecifier): boolean =>
                item.name.text === key.text && TypeScriptSource.importedName(item) === key.text,
            ),
        ),
    )
  }

  private static isProtocolKey(key: ts.Expression): boolean {
    return (
      ts.isPropertyAccessExpression(key) &&
      ts.isIdentifier(key.expression) &&
      key.expression.text === 'Symbol' &&
      [
        'asyncDispose',
        'asyncIterator',
        'dispose',
        'hasInstance',
        'isConcatSpreadable',
        'iterator',
        'match',
        'matchAll',
        'replace',
        'search',
        'species',
        'split',
        'toPrimitive',
        'toStringTag',
        'unscopables',
      ].includes(key.name.text)
    )
  }

  private static isObjectConstructor(expression: ts.Expression): boolean {
    return ts.isIdentifier(expression)
      ? expression.text === 'Object'
      : ts.isPropertyAccessExpression(expression) &&
          expression.name.text === 'Object' &&
          ts.isIdentifier(expression.expression) &&
          expression.expression.text === 'globalThis'
  }
}

export class TestEvidenceRules {
  private constructor() {}

  /** @anchor test-antipattern-gate */
  public static readonly testEvidence: ESLintRule.RuleModule = {
    create(context: ESLintRule.RuleContext): ESLintRule.RuleListener {
      return {
        Program(): void {
          TestEvidenceRules.testQuality(context.sourceCode.text, context.filename, context)
        },
      }
    },
  }

  private static testBindings(
    context: ESLintRule.RuleContext,
  ): ReadonlyMap<number, Scope.Variable> {
    const bindings: Map<number, Scope.Variable> = new Map()
    for (const scope of context.sourceCode.scopeManager.scopes) {
      for (const variable of scope.variables) {
        for (const identifier of [
          ...variable.identifiers,
          ...variable.references.map(
            (reference: Scope.Reference): Scope.Reference['identifier'] => reference.identifier,
          ),
        ]) {
          const offset: Option.Option<number> = Option.fromUndefinedOr(identifier.range?.[0])
          if (Option.isSome(offset)) bindings.set(offset.value, variable)
        }
      }
    }
    return bindings
  }

  private static collectTestReaders(
    sourceFile: ts.SourceFile,
    bindings: ReadonlyMap<number, Scope.Variable>,
    addSourceReaders: (value: Scope.Variable) => void,
  ): void {
    for (const statement of sourceFile.statements) {
      if (
        ts.isImportDeclaration(statement) &&
        ts.isStringLiteral(statement.moduleSpecifier) &&
        ['node:fs', 'node:fs/promises'].includes(statement.moduleSpecifier.text)
      ) {
        for (const binding of TypeScriptSource.namedImports(statement)) {
          const variable: Option.Option<Scope.Variable> = Option.fromUndefinedOr(
            bindings.get(binding.name.getStart(sourceFile)),
          )
          if (
            Option.isSome(variable) &&
            ['readFile', 'readFileSync'].includes(TypeScriptSource.importedName(binding))
          )
            addSourceReaders(variable.value)
        }
      }
    }
  }

  private static testQuality(
    source: string,
    relativePath: string,
    context: ESLintRule.RuleContext,
  ): void {
    const sourceFile: ts.SourceFile = ts.createSourceFile(
      relativePath,
      source,
      ts.ScriptTarget.Latest,
      true,
    )
    const report: (node: ts.Node, message: string) => void = (
      node: ts.Node,
      message: string,
    ): void => {
      const start: ts.LineAndCharacter = sourceFile.getLineAndCharacterOfPosition(
        node.getStart(sourceFile),
      )
      const end: ts.LineAndCharacter = sourceFile.getLineAndCharacterOfPosition(node.getEnd())
      context.report({
        loc: {
          start: { line: start.line + 1, column: start.character },
          end: { line: end.line + 1, column: end.character },
        },
        message,
      })
    }
    const bindings: ReadonlyMap<number, Scope.Variable> = TestEvidenceRules.testBindings(context)
    const sourceReaders: Set<Scope.Variable> = new Set()
    const sourceVariables: Set<Scope.Variable> = new Set()
    const evidenceVariables: Set<Scope.Variable> = new Set()
    const sourcePathVariables: Set<Scope.Variable> = new Set()
    TestEvidenceRules.collectTestReaders(
      sourceFile,
      bindings,
      sourceReaders.add.bind(sourceReaders),
    )
    const hasBinding: (node: ts.Identifier, variables: ReadonlySet<Scope.Variable>) => boolean = (
      node: ts.Identifier,
      variables: ReadonlySet<Scope.Variable>,
    ): boolean =>
      Option.exists(
        Option.fromUndefinedOr(bindings.get(node.getStart(sourceFile))),
        (variable: Scope.Variable): boolean => variables.has(variable),
      )
    const hasSourcePath: (node: ts.Node) => boolean = (node: ts.Node): boolean => {
      if (ts.isStringLiteralLike(node))
        return [
          '.ts',
          '.tsx',
          '.js',
          '.jsx',
          '.cjs',
          '.cjsx',
          '.mjs',
          '.mjsx',
          '.lua',
          '.html',
        ].includes(extname(node.text))
      if (ts.isIdentifier(node)) return hasBinding(node, sourcePathVariables)
      return node.getChildren(sourceFile).some(hasSourcePath)
    }
    const readsSource: (node: ts.Node) => boolean = (node: ts.Node): boolean => {
      if (ts.isIdentifier(node)) return hasBinding(node, sourceVariables)
      if (ts.isAwaitExpression(node) || ts.isParenthesizedExpression(node))
        return readsSource(node.expression)
      if (ts.isPropertyAccessExpression(node)) return readsSource(node.expression)
      if (ts.isElementAccessExpression(node)) return readsSource(node.expression)
      if (ts.isCallExpression(node)) {
        if (ts.isIdentifier(node.expression) && hasBinding(node.expression, sourceReaders))
          return Option.exists(Option.fromUndefinedOr(node.arguments[0]), hasSourcePath)
        if (ts.isPropertyAccessExpression(node.expression)) {
          const member: string = node.expression.name.text
          return (
            ['printFile', 'printNode', 'getText'].includes(member) ||
            (['replace', 'replaceAll', 'slice', 'split', 'trim', 'toString'].includes(member) &&
              readsSource(node.expression.expression))
          )
        }
      }
      return false
    }
    const inspectsSource: (node: ts.Node) => boolean = (node: ts.Node): boolean => {
      if (ts.isIdentifier(node)) return hasBinding(node, evidenceVariables)
      if (
        ts.isCallExpression(node) &&
        ts.isPropertyAccessExpression(node.expression) &&
        [
          'includes',
          'indexOf',
          'lastIndexOf',
          'search',
          'match',
          'matchAll',
          'startsWith',
          'endsWith',
          'split',
        ].includes(node.expression.name.text) &&
        readsSource(node.expression.expression)
      )
        return true
      if (
        ts.isCallExpression(node) &&
        ts.isPropertyAccessExpression(node.expression) &&
        node.expression.name.text === 'test' &&
        node.arguments.some(readsSource)
      )
        return true
      if (ts.isPropertyAccessExpression(node) || ts.isPrefixUnaryExpression(node))
        return inspectsSource(ts.isPropertyAccessExpression(node) ? node.expression : node.operand)
      if (ts.isParenthesizedExpression(node) || ts.isAwaitExpression(node))
        return inspectsSource(node.expression)
      return (
        ts.isBinaryExpression(node) && (inspectsSource(node.left) || inspectsSource(node.right))
      )
    }
    const checkOperands: (
      node: ts.CallExpression,
      actual: Option.Option<ts.Expression>,
      expected: Option.Option<ts.Expression>,
      substring: boolean,
    ) => void = (
      node: ts.CallExpression,
      actual: Option.Option<ts.Expression>,
      expected: Option.Option<ts.Expression>,
      substring: boolean,
    ): void => {
      if (Option.isNone(actual)) return
      if (inspectsSource(actual.value) || (substring && readsSource(actual.value)))
        report(node, 'MKTEST001 源码子串不能充当行为证据；请验证执行结果或解析后的结构。')
      if (
        Option.isSome(expected) &&
        actual.value.getText(sourceFile) === expected.value.getText(sourceFile)
      )
        report(node, 'MKTEST002 实际值和预期值是同一表达式；预期须独立于被测实现。')
    }
    const bindValue: (node: ts.Node) => void = (node: ts.Node): void => {
      if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name)) {
        const initializer: Option.Option<ts.Expression> = Option.fromUndefinedOr(node.initializer)
        if (Option.isNone(initializer)) return
        const variable: Option.Option<Scope.Variable> = Option.fromUndefinedOr(
          bindings.get(node.name.getStart(sourceFile)),
        )
        if (Option.isSome(variable)) {
          if (hasSourcePath(initializer.value)) sourcePathVariables.add(variable.value)
          if (readsSource(initializer.value)) sourceVariables.add(variable.value)
          if (inspectsSource(initializer.value)) evidenceVariables.add(variable.value)
        }
      }
    }
    const checkExpectation: (node: ts.CallExpression) => void = (node: ts.CallExpression): void => {
      const expression: ts.Expression = node.expression
      if (!ts.isPropertyAccessExpression(expression)) return
      const name: string = expression.name.text
      if (
        ![
          'toBe',
          'toEqual',
          'toStrictEqual',
          'toBeTruthy',
          'toBeFalsy',
          'toContain',
          'toMatch',
          'toHaveLength',
        ].includes(name)
      )
        return
      let receiver: ts.Expression = expression.expression
      while (ts.isPropertyAccessExpression(receiver)) receiver = receiver.expression
      if (
        !ts.isCallExpression(receiver) ||
        !ts.isIdentifier(receiver.expression) ||
        receiver.expression.text !== 'expect'
      )
        return
      const expected: Option.Option<ts.Expression> = Option.fromNullishOr(node.arguments[0])
      const stringMatcher: boolean = Option.exists(
        expected,
        (argument: ts.Expression): boolean =>
          ts.isCallExpression(argument) &&
          ts.isPropertyAccessExpression(argument.expression) &&
          ts.isIdentifier(argument.expression.expression) &&
          argument.expression.expression.text === 'expect' &&
          ['stringContaining', 'stringMatching'].includes(argument.expression.name.text),
      )
      checkOperands(
        node,
        Option.fromNullishOr(receiver.arguments[0]),
        expected,
        stringMatcher || ['toContain', 'toMatch'].includes(name),
      )
    }
    const visit: (node: ts.Node) => void = (node: ts.Node): void => {
      bindValue(node)
      if (ts.isCallExpression(node)) {
        if (TestEvidenceRules.isAssertion(node.expression)) {
          checkOperands(
            node,
            Option.fromNullishOr(node.arguments[0]),
            Option.fromNullishOr(node.arguments[1]),
            ts.isPropertyAccessExpression(node.expression) &&
              ['match', 'doesNotMatch'].includes(node.expression.name.text),
          )
        }
        checkExpectation(node)
      }
      ts.forEachChild(node, visit)
    }
    visit(sourceFile)
  }

  /** @anchor test-antipattern-gate */
  private static isAssertion(node: ts.Expression): boolean {
    if (ts.isIdentifier(node)) return node.text === 'assert'
    return (
      ts.isPropertyAccessExpression(node) &&
      ts.isIdentifier(node.expression) &&
      node.expression.text === 'assert' &&
      [
        'ok',
        'equal',
        'strictEqual',
        'deepEqual',
        'deepStrictEqual',
        'match',
        'doesNotMatch',
      ].includes(node.name.text)
    )
  }
}
