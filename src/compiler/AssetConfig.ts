import { CompilerError } from './BuildOutput.ts'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { z } from 'zod'
import ts from 'typescript'
import { Option } from 'effect'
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
  /** @throws {AssetError} 游戏工作区配置文件的语法或选项无效。 */
  public static read(root: string): AssetOptions {
    const file: string = resolve(root, AssetConfig.file)
    if (!existsSync(file)) return AssetConfig.schema.parse({})
    const source: ts.SourceFile = AssetConfig.parse(file)
    const result: z.ZodSafeParseResult<AssetOptions> = AssetConfig.schema.safeParse(
      AssetConfig.constant(source, AssetConfig.file, 'assetConfig', ''),
    )
    if (!result.success) throw new AssetError(AssetConfig.file, z.prettifyError(result.error))
    return result.data
  }
  /** @throws {AssetError} 可编辑支持文件只接受指定的静态常量。 */
  public static constant(
    source: ts.SourceFile,
    path: string,
    name: string,
    type: string,
  ): z.util.JSONType {
    const data: ts.Statement[] = source.statements.filter(
      (s: ts.Statement): boolean =>
        !ts.isImportDeclaration(s) || s.importClause?.phaseModifier !== ts.SyntaxKind.TypeKeyword,
    )
    const item: Option.Option<ts.Statement> = Option.fromUndefinedOr(data[0])
    if (
      data.length !== 1 ||
      Option.isNone(item) ||
      !ts.isVariableStatement(item.value) ||
      item.value.modifiers?.some(
        (m: ts.ModifierLike): boolean => m.kind === ts.SyntaxKind.ExportKeyword,
      ) !== true ||
      (item.value.declarationList.flags & ts.NodeFlags.Const) === 0 ||
      item.value.declarationList.declarations.length !== 1
    )
      throw new AssetError(path, '请导出一个静态配置常量 export const ' + name)
    const declaration: ts.VariableDeclaration = Option.getOrThrow(
      Option.fromUndefinedOr(item.value.declarationList.declarations[0]),
    )
    const expression: Option.Option<ts.Expression> = Option.fromUndefinedOr(declaration.initializer)
    if (declaration.name.getText() !== name || Option.isNone(expression))
      throw new AssetError(path, '缺少 ' + name + ' 配置对象')
    if (type.length > 0 && declaration.type?.getText() !== type)
      throw new AssetError(path, '请保留配置类型 ' + type)
    return AssetConfig.literal(expression.value, path)
  }
  /** @throws {AssetError} 对象语法错误时不能采用 TypeScript 恢复出的部分配置。 */
  public static parse(file: string): ts.SourceFile {
    const options: ts.CompilerOptions = { noLib: true, noResolve: true, types: [] }
    const host: ts.CompilerHost = ts.createCompilerHost(options, true)
    const program: ts.Program = ts.createProgram([file], options, host)
    const source: ts.SourceFile = Option.getOrThrow(
      Option.fromUndefinedOr(program.getSourceFile(file)),
    )
    const errors: readonly ts.Diagnostic[] = program.getSyntacticDiagnostics(source)
    if (errors.length > 0) throw new AssetError(file, ts.formatDiagnostics(errors, host))
    return source
  }
  /** @throws {AssetError} 支持文件中只能声明静态数据。 */
  private static literal(this: void, node: ts.Expression, path: string): z.util.JSONType {
    if (ts.isSatisfiesExpression(node)) return AssetConfig.literal(node.expression, path)
    if (node.kind === ts.SyntaxKind.NullKeyword) return null
    if (
      ts.isPrefixUnaryExpression(node) &&
      node.operator === ts.SyntaxKind.MinusToken &&
      ts.isNumericLiteral(node.operand)
    )
      return -Number(node.operand.text)
    if (ts.isStringLiteralLike(node)) return node.text
    if (ts.isNumericLiteral(node)) return Number(node.text)
    if (node.kind === ts.SyntaxKind.TrueKeyword || node.kind === ts.SyntaxKind.FalseKeyword)
      return node.kind === ts.SyntaxKind.TrueKeyword
    if (ts.isArrayLiteralExpression(node)) {
      const values: z.util.JSONType[] = []
      for (const element of node.elements) values.push(AssetConfig.literal(element, path))
      return values
    }
    if (ts.isObjectLiteralExpression(node)) return AssetConfig.object(node, path)
    throw new AssetError(path, '请使用字面量 ' + node.getText())
  }

  /** @throws {AssetError} 配置对象必须由不重复的静态属性组成。 */
  private static object(node: ts.ObjectLiteralExpression, path: string): z.util.JSONType {
    const entries: Map<string, z.util.JSONType> = new Map()
    for (const property of node.properties) {
      if (
        !ts.isPropertyAssignment(property) ||
        !(ts.isIdentifier(property.name) || ts.isStringLiteral(property.name))
      )
        throw new AssetError(path, '请使用静态属性 ' + property.getText())
      if (entries.has(property.name.text))
        throw new AssetError(path, '重复配置项 ' + property.name.text)
      entries.set(property.name.text, AssetConfig.literal(property.initializer, path))
    }
    return Object.fromEntries(entries)
  }
}
