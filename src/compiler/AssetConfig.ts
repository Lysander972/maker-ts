import { Dict, Option } from 'static-oop-for-aot'
import assert from 'node:assert/strict'
import { CompilerError } from './BuildOutput.ts'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { z } from 'zod'
import ts from 'typescript'
import type { AssetOptions, ImageConfig, ImageFile, PruneConfig } from './AssetOptions.d.ts'

export class AssetError extends CompilerError {
  private readonly file: string
  public constructor(file: string, detail: string, options: ErrorOptions = {}) {
    super('AssetError', file + ' ' + detail, options)
    this.file = file
  }
  public get source(): string {
    return this.file
  }
}

/**
 * @need implementation: impl-asset-build
 */
export class AssetConfig {
  private constructor() {}
  public static readonly file: string = 'config/assets.ts'
  private static readonly format: z.ZodType<ImageConfig['format']> = z.enum([
    'webp',
    'jpeg',
    'png',
    'original',
  ])
  private static readonly quality: z.ZodNumber = z.number().int().min(1).max(100)
  private static readonly patterns: z.ZodArray<z.ZodString> = z.array(z.string().min(1))
  private static readonly override: z.ZodType<ImageFile> = z.strictObject({
    path: z.string().min(1),
    quality: AssetConfig.quality.exactOptional(),
    format: AssetConfig.format.exactOptional(),
    enabled: z.boolean().exactOptional(),
  })
  private static readonly images: z.ZodType<ImageConfig> = z.strictObject({
    enabled: z.boolean().default(false),
    quality: AssetConfig.quality.default(80),
    format: AssetConfig.format.default('original'),
    exclude: AssetConfig.patterns.default([]),
    files: z.array(AssetConfig.override).default([]),
  })
  private static readonly prune: z.ZodType<PruneConfig> = z.strictObject({
    enabled: z.boolean().default(false),
    keep: AssetConfig.patterns.default([]),
  })
  private static readonly schema: z.ZodType<AssetOptions> = z.strictObject({
    prune: AssetConfig.prune.prefault({}),
    images: AssetConfig.images.prefault({}),
  })
  /**
   * 游戏工作区配置文件的语法或选项无效。
   * @throws {AssetError}
   */
  public static read(root: string): AssetOptions {
    const file: string = resolve(root, AssetConfig.file)
    if (!existsSync(file)) return AssetConfig.schema.parse({})
    const source: ts.SourceFile = AssetConfig.parse(file)
    const value: Option<NonNullable<z.util.JSONType>> = AssetConfig.constant(
      source,
      AssetConfig.file,
    )
    const result: z.ZodSafeParseResult<AssetOptions> = value.isSome()
      ? AssetConfig.schema.safeParse(value.value)
      : AssetConfig.schema.safeParse(null)
    if (!result.success) throw new AssetError(AssetConfig.file, z.prettifyError(result.error))
    return result.data
  }
  /**
   * 可编辑支持文件只接受指定的静态常量。
   * @throws {AssetError}
   */
  private static constant(
    source: ts.SourceFile,
    path: string,
  ): Option<NonNullable<z.util.JSONType>> {
    const data: ts.Statement[] = source.statements.filter(
      (s: ts.Statement): boolean =>
        !ts.isImportDeclaration(s) ||
        !Option.fromUndefined(s.importClause).mapOr(false, (clause: ts.ImportClause): boolean =>
          Option.fromUndefined(clause.phaseModifier).mapOr(
            false,
            (modifier: ts.ImportPhaseModifierSyntaxKind): boolean =>
              modifier === ts.SyntaxKind.TypeKeyword,
          ),
        ),
    )
    const item: Option<ts.Statement> = Option.fromUndefined(data[0])
    if (
      data.length !== 1 ||
      item.isNone() ||
      !ts.isExportAssignment(item.value) ||
      Option.fromUndefined(item.value.isExportEquals).getOr(false)
    )
      throw new AssetError(path, '请用 export default 导出一个静态配置对象')
    return AssetConfig.literal(item.value.expression, path)
  }
  /**
   * 对象语法错误时不能采用 TypeScript 恢复出的部分配置。
   * @throws {AssetError}
   */
  private static parse(file: string): ts.SourceFile {
    const options: ts.CompilerOptions = { noLib: true, noResolve: true, types: [] }
    const host: ts.CompilerHost = ts.createCompilerHost(options, true)
    const program: ts.Program = ts.createProgram([file], options, host)
    const sourceOption: Option<ts.SourceFile> = Option.fromUndefined(program.getSourceFile(file))
    assert.ok(sourceOption.isSome())
    const source: ts.SourceFile = sourceOption.value
    const errors: readonly ts.Diagnostic[] = program.getSyntacticDiagnostics(source)
    if (errors.length > 0) throw new AssetError(file, ts.formatDiagnostics(errors, host))
    return source
  }
  /**
   * 支持文件中只能声明静态数据。
   * @throws {AssetError}
   */
  private static literal(
    this: void,
    node: ts.Expression,
    path: string,
  ): Option<NonNullable<z.util.JSONType>> {
    if (ts.isSatisfiesExpression(node)) return AssetConfig.literal(node.expression, path)
    if (node.kind === ts.SyntaxKind.NullKeyword) return Option.None()
    if (
      ts.isPrefixUnaryExpression(node) &&
      node.operator === ts.SyntaxKind.MinusToken &&
      ts.isNumericLiteral(node.operand)
    )
      return Option.Some(-Number(node.operand.text))
    if (ts.isStringLiteralLike(node)) return Option.Some(node.text)
    if (ts.isNumericLiteral(node)) return Option.Some(Number(node.text))
    if (node.kind === ts.SyntaxKind.TrueKeyword || node.kind === ts.SyntaxKind.FalseKeyword)
      return Option.Some(node.kind === ts.SyntaxKind.TrueKeyword)
    if (ts.isArrayLiteralExpression(node)) {
      const values: z.util.JSONType[] = []
      for (const element of node.elements) {
        const value: Option<NonNullable<z.util.JSONType>> = AssetConfig.literal(element, path)
        if (value.isSome()) values.push(value.value)
        else values.push(null)
      }
      return Option.Some(values)
    }
    if (ts.isObjectLiteralExpression(node)) return AssetConfig.object(node, path)
    throw new AssetError(path, '请使用字面量 ' + node.getText())
  }

  /**
   * 配置对象必须由不重复的静态属性组成。
   * @throws {AssetError}
   */
  private static object(
    node: ts.ObjectLiteralExpression,
    path: string,
  ): Option<NonNullable<z.util.JSONType>> {
    const entries: Map<string, z.util.JSONType> = new Map()
    for (const property of node.properties) {
      if (
        !ts.isPropertyAssignment(property) ||
        !(ts.isIdentifier(property.name) || ts.isStringLiteral(property.name))
      )
        throw new AssetError(path, '请使用静态属性 ' + property.getText())
      if (entries.has(property.name.text))
        throw new AssetError(path, '重复配置项 ' + property.name.text)
      const value: Option<NonNullable<z.util.JSONType>> = AssetConfig.literal(
        property.initializer,
        path,
      )
      if (value.isSome()) entries.set(property.name.text, value.value)
      else entries.set(property.name.text, null)
    }
    return Option.Some(Dict.fromEntries(entries))
  }
}
