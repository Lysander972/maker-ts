import { Option } from 'static-oop-for-aot'
import assert from 'node:assert/strict'
import { extname, posix } from 'node:path'
import {
  getPropertyName,
  getStaticValue,
  type StaticValue,
  READ,
  ReferenceTracker,
} from '@eslint-community/eslint-utils'
import ts from 'typescript'
import { Lang, parse } from '@ast-grep/napi'
import { z } from 'zod'
import esquery from 'esquery'
import type { Literal as EstreeLiteral } from 'estree'
import { StaticExemptionTag, TypeScriptSource } from './TypeScriptSource.ts'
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

export interface SourcePackage {
  readonly dependencies: readonly string[]
  readonly name: string
  readonly rootRelativePath: string
}

/**
 * @anchor static-oop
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
  public static check(
    sourceFile: ts.SourceFile,
    checker: ts.TypeChecker,
    relativePath: string,
    implementation: boolean,
  ): string[] {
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
    if (!implementation) return violations
    const rules: FormatRule[] = [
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
    const passthroughExemptRanges: readonly ReviewRange[] = StructuralRules.exemptRanges(
      sourceFile,
      StaticExemptionTag.Passthrough,
    )
    violations.push(...StructuralRules.regexViolationsFromRoot(sourceFile, root, relativePath))
    violations.push(
      ...StructuralRules.semanticViolations(
        sourceFile,
        relativePath,
        passthroughExemptRanges,
        checker,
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
    return StructuralRules.regexViolationsFromRoot(sourceFile, root, sourceFile.fileName)
  }

  private static regexViolationsFromRoot(
    sourceFile: ts.SourceFile,
    root: SgNode,
    relativePath: string,
  ): string[] {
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
          relativePath +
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
  private static semanticViolations(
    sourceFile: ts.SourceFile,
    relativePath: string,
    passthroughExemptRanges: readonly ReviewRange[],
    checker: ts.TypeChecker,
  ): string[] {
    const contractMembers: Set<string> = new Set<string>()
    const methods: ts.MethodDeclaration[] = []
    const report = (node: ts.Node, id: string, message: string): void => {
      violations.push(
        `${relativePath}:${String(sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).line + 1)}:${String(sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).character + 1)}: ${id} ${message}`,
      )
    }
    const violations: string[] = []
    const collectContracts = (node: ts.Node): void => {
      if (ts.isInterfaceDeclaration(node) || ts.isTypeLiteralNode(node)) {
        for (const member of node.members) {
          const name: Option<ts.DeclarationName> = Option.fromUndefined(member.name)
          if (name.isSome() && ts.isIdentifier(name.value)) contractMembers.add(name.value.text)
        }
      }
      if (ts.isMethodDeclaration(node)) {
        methods.push(node)
      }
    }
    const boundaryTags: ReadonlySet<string> = new Set([
      StaticExemptionTag.ExternalInput,
      StaticExemptionTag.ModulePath,
    ])
    const registeredTags: z.ZodType<StaticExemptionTag> = z.enum(StaticExemptionTag)
    const collect = (node: ts.Node): void => {
      for (const tag of ts.getJSDocTags(node)) {
        const name: string = tag.tagName.text
        if (name.endsWith('-exempt') && !registeredTags.safeParse(name).success)
          report(tag, 'MK049', '静态检查豁免标签必须在 StaticExemptionTag 登记。')
        if (
          boundaryTags.has(name) &&
          (Option.fromUndefined(tag.comment).isNone() || !ts.isFunctionLike(node))
        )
          report(tag, 'MK049', '外部输入豁免应标记到具体边界声明并说明输入来源。')
      }
      collectContracts(node)
      ts.forEachChild(node, collect)
    }
    collect(sourceFile)
    for (const method of methods) {
      if (!ts.isIdentifier(method.name)) {
        continue
      }
      const name: string = method.name.text
      const declaredModifiers: Option<ts.NodeArray<ts.ModifierLike>> = Option.fromUndefined(
        method.modifiers,
      )
      const override: boolean =
        declaredModifiers.mapOr(false, (modifiers: ts.NodeArray<ts.ModifierLike>): boolean =>
          modifiers.some(
            (modifier: ts.ModifierLike): boolean => modifier.kind === ts.SyntaxKind.OverrideKeyword,
          ),
        ) || contractMembers.has(name)
      if (override) {
        continue
      }
      const body: Option<readonly ts.Statement[]> = Option.fromNullable(method.body).map(
        (block: ts.Block): readonly ts.Statement[] => block.statements,
      )
      const single: Option<ts.Statement> = body.flatMap(
        (statements: readonly ts.Statement[]): Option<ts.Statement> =>
          statements.length === 1 ? Option.fromNullable(statements[0]) : Option.None(),
      )
      const forwarded: boolean = single
        .flatMap((statement: ts.Statement): Option<ts.Expression> =>
          ts.isReturnStatement(statement)
            ? Option.fromNullable(statement.expression)
            : ts.isExpressionStatement(statement)
              ? Option.Some(statement.expression)
              : Option.None(),
        )
        .mapOr(
          false,
          (expression: ts.Expression): boolean =>
            StructuralRules.isPassthroughForward(expression, method, checker) &&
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
    checker: ts.TypeChecker,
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
      ) &&
      !StructuralRules.nativeVoidCall(call, checker)
    )
  }

  /**
   * Lua 的无返回方法由第二层绑定接收者，游戏代码只能调用公开封装。
   * @need implementation: impl-sdk-option-boundary
   */
  private static nativeVoidCall(call: ts.CallExpression, checker: ts.TypeChecker): boolean {
    const signature: Option<ts.Signature> = Option.fromUndefined(checker.getResolvedSignature(call))
    if (signature.isNone() || (signature.value.getReturnType().flags & ts.TypeFlags.Void) === 0)
      return false
    const declaration: Option<ts.Declaration> = Option.fromUndefined(signature.value.declaration)
    if (declaration.isNone() || !declaration.value.getSourceFile().isDeclarationFile) return false
    const module: Option<ts.Node> = Option.fromUndefined(
      ts.findAncestor(declaration.value, ts.isModuleDeclaration),
    )
    return (
      module.isSome() &&
      ts.isModuleDeclaration(module.value) &&
      ts.isStringLiteral(module.value.name) &&
      module.value.name.text === 'maker/internal'
    )
  }

  private static isPlainReceiver(receiver: ts.Expression): boolean {
    if (ts.isParenthesizedExpression(receiver) || ts.isPropertyAccessExpression(receiver)) {
      return StructuralRules.isPlainReceiver(receiver.expression)
    }
    return ts.isIdentifier(receiver) || receiver.kind === ts.SyntaxKind.ThisKeyword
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
      (ts.isFunctionDeclaration(node) &&
        Option.fromUndefined(node.parent).isSome() &&
        ts.isSourceFile(node.parent))
    )
  }

  /** @anchor format-exemption */
  public static exemptRanges(sourceFile: ts.SourceFile, tagName: string): readonly ReviewRange[] {
    const ranges: ReviewRange[] = []
    const visit = (node: ts.Node): void => {
      if (
        StructuralRules.isDocHost(node) &&
        ts
          .getJSDocTags(node)
          .some(
            (tag: ts.JSDocTag): boolean =>
              tag.tagName.text === tagName && Option.fromUndefined(tag.comment).isSome(),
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
      const { Literal, 'Program:exit': exit }: ESLintRule.RuleListener =
        RegexConfigurationRules.lintRegex.create(context)
      const checkLiteral: Option<NonNullable<ESLintRule.RuleListener['Literal']>> =
        Option.fromUndefined(Literal)
      const checkProgram: Option<NonNullable<ESLintRule.RuleListener['Program:exit']>> =
        Option.fromUndefined(exit)
      assert.ok(checkLiteral.isSome() && checkProgram.isSome())
      return { Literal: checkLiteral.value, 'Program:exit': checkProgram.value }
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
          if (
            node.type === 'Literal' &&
            Option.fromNullable(node.value).mapOr(
              false,
              (value: NonNullable<EstreeLiteral['value']>): boolean => value instanceof RegExp,
            )
          ) {
            context.report({ node, message: '正则必须逐处说明豁免理由。' })
          }
        },
        Property(node: ESLintRule.Node): void {
          if (node.type !== 'Property' || node.parent.type !== 'ObjectExpression') return
          const scope: Scope.Scope = context.sourceCode.getScope(node)
          const key: Option<string> = Option.fromNullable(getPropertyName(node, scope))
          const constant: Option<StaticValue> = Option.fromNullable(
            getStaticValue(node.value, scope),
          )
          if (constant.isNone()) return
          const value: z.ZodSafeParseResult<string> = z.string().safeParse(constant.value.value)
          if (
            value.success &&
            key.isSome() &&
            (key.value === 'regex' ||
              (key.value === 'selector' &&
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
    return (
      selector.type === 'attribute' &&
      Option.fromUndefined(selector.value).mapOr(
        false,
        (value: NonNullable<esquery.Attribute['value']>): boolean => value.type === 'regexp',
      )
    )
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
    const owner = (candidate: string): Option<SourcePackage> =>
      Option.fromUndefined(
        ordered.find(
          (entry: SourcePackage): boolean =>
            entry.rootRelativePath === '.' ||
            candidate === entry.rootRelativePath ||
            candidate.startsWith(entry.rootRelativePath + '/'),
        ),
      )
    const sourceOwner: Option<SourcePackage> = owner(relativePath)
    const violations: string[] = []
    const check = (node: ts.Node, specifier: string): void => {
      if (sourceOwner.isNone()) return
      if (specifier.startsWith('.')) {
        const targetRelativePath: string = posix.normalize(
          posix.join(posix.dirname(relativePath), specifier),
        )
        const targetOwner: Option<SourcePackage> = owner(targetRelativePath)
        if (
          targetOwner.isSome() &&
          targetOwner.value.rootRelativePath !== sourceOwner.value.rootRelativePath
        )
          violations.push(
            `${relativePath}:${String(sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).line + 1)}:${String(sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).character + 1)}: MK041 跨包 import 必须使用目标包 exports：${specifier} -> ${targetOwner.value.name}`,
          )
        return
      }
      const targetOwner: Option<SourcePackage> = Option.fromUndefined(
        ordered.find((entry: SourcePackage): boolean =>
          ModuleImportRules.matchesPackage(specifier, entry.name),
        ),
      )
      if (targetOwner.isNone()) return
      if (targetOwner.value.rootRelativePath === sourceOwner.value.rootRelativePath)
        violations.push(
          `${relativePath}:${String(sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).line + 1)}:${String(sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).character + 1)}: MK041 包内 import 必须使用相对路径：${specifier}`,
        )
      else if (!sourceOwner.value.dependencies.includes(targetOwner.value.name))
        violations.push(
          `${relativePath}:${String(sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).line + 1)}:${String(sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).character + 1)}: MK041 跨包 import 必须在来源包声明直接依赖：${targetOwner.value.name}`,
        )
    }
    const visit = (node: ts.Node): void => {
      if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) {
        const specifier: Option<ts.Expression> = Option.fromUndefined(node.moduleSpecifier)
        if (specifier.isSome() && ts.isStringLiteral(specifier.value))
          check(specifier.value, specifier.value.text)
      }
      if (
        ts.isImportTypeNode(node) &&
        ts.isLiteralTypeNode(node.argument) &&
        ts.isStringLiteral(node.argument.literal)
      )
        check(node.argument, node.argument.literal.text)
      if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword) {
        const dynamicSpecifier: Option<ts.Expression> = Option.fromUndefined(node.arguments[0])
        if (dynamicSpecifier.isSome() && ts.isStringLiteral(dynamicSpecifier.value))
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
          const offset: Option<number> = Option.fromUndefined(identifier.range).map(
            (range: readonly [number, number]): number => range[0],
          )
          if (offset.isSome()) bindings.set(offset.value, variable)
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
          const variable: Option<Scope.Variable> = Option.fromUndefined(
            bindings.get(binding.name.getStart(sourceFile)),
          )
          if (
            variable.isSome() &&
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
    const report = (node: ts.Node, message: string): void => {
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
    const hasBinding = (node: ts.Identifier, variables: ReadonlySet<Scope.Variable>): boolean =>
      Option.fromUndefined(bindings.get(node.getStart(sourceFile))).mapOr(
        false,
        (variable: Scope.Variable): boolean => variables.has(variable),
      )
    const hasSourcePath = (node: ts.Node): boolean => {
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
    const readsSource = (node: ts.Node): boolean => {
      if (ts.isIdentifier(node)) return hasBinding(node, sourceVariables)
      if (ts.isAwaitExpression(node) || ts.isParenthesizedExpression(node))
        return readsSource(node.expression)
      if (ts.isPropertyAccessExpression(node)) return readsSource(node.expression)
      if (ts.isElementAccessExpression(node)) return readsSource(node.expression)
      if (ts.isCallExpression(node)) {
        if (ts.isIdentifier(node.expression) && hasBinding(node.expression, sourceReaders))
          return Option.fromUndefined(node.arguments[0]).mapOr(false, hasSourcePath)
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
    const inspectsSource = (node: ts.Node): boolean => {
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
    const checkOperands = (
      node: ts.CallExpression,
      actual: Option<ts.Expression>,
      expected: Option<ts.Expression>,
      substring: boolean,
    ): void => {
      if (actual.isNone()) return
      if (inspectsSource(actual.value) || (substring && readsSource(actual.value)))
        report(node, 'MKTEST001 源码子串不能充当行为证据；请验证执行结果或解析后的结构。')
      if (
        expected.isSome() &&
        actual.value.getText(sourceFile) === expected.value.getText(sourceFile)
      )
        report(node, 'MKTEST002 实际值和预期值是同一表达式；预期须独立于被测实现。')
    }
    const bindValue = (node: ts.Node): void => {
      if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name)) {
        const initializer: Option<ts.Expression> = Option.fromUndefined(node.initializer)
        if (initializer.isNone()) return
        const variable: Option<Scope.Variable> = Option.fromUndefined(
          bindings.get(node.name.getStart(sourceFile)),
        )
        if (variable.isSome()) {
          if (hasSourcePath(initializer.value)) sourcePathVariables.add(variable.value)
          if (readsSource(initializer.value)) sourceVariables.add(variable.value)
          if (inspectsSource(initializer.value)) evidenceVariables.add(variable.value)
        }
      }
    }
    const checkExpectation = (node: ts.CallExpression): void => {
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
      const expected: Option<ts.Expression> = Option.fromNullable(node.arguments[0])
      const stringMatcher: boolean = expected.mapOr(
        false,
        (argument: ts.Expression): boolean =>
          ts.isCallExpression(argument) &&
          ts.isPropertyAccessExpression(argument.expression) &&
          ts.isIdentifier(argument.expression.expression) &&
          argument.expression.expression.text === 'expect' &&
          ['stringContaining', 'stringMatching'].includes(argument.expression.name.text),
      )
      checkOperands(
        node,
        Option.fromNullable(receiver.arguments[0]),
        expected,
        stringMatcher || ['toContain', 'toMatch'].includes(name),
      )
    }
    const visit = (node: ts.Node): void => {
      bindValue(node)
      if (ts.isCallExpression(node)) {
        if (TestEvidenceRules.isAssertion(node.expression)) {
          checkOperands(
            node,
            Option.fromNullable(node.arguments[0]),
            Option.fromNullable(node.arguments[1]),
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
