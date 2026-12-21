import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { z } from 'zod'
import ts from 'typescript'
import { Option } from 'effect'

export enum ImageFormat {
  Webp = 'webp',
  Jpeg = 'jpeg',
  Png = 'png',
  Original = 'original',
}

export interface ImageSettings {
  readonly quality: number
  readonly format: Lowercase<keyof typeof ImageFormat>
  readonly enabled: boolean
}

export interface ImageFile extends Partial<ImageSettings> {
  readonly path: string
}

interface ImageConfig extends ImageSettings {
  readonly files: readonly ImageFile[]
  readonly exclude: readonly string[]
}

interface PruneConfig {
  readonly enabled: boolean
  readonly keep: readonly string[]
}

export interface AssetOptions {
  readonly prune: PruneConfig
  readonly images: ImageConfig
}

export class AssetError extends Error {
  public constructor(
    private readonly file: string,
    detail: string,
    options: ErrorOptions = {},
  ) {
    super(file + ' ' + detail, options)
    this.name = 'AssetError'
  }
  public get source(): string {
    return this.file
  }
}

// @need implementation: impl-asset-build
export class AssetConfig {
  private constructor() {}
  public static readonly file: string = 'config/assets.ts'
  private static readonly quality: z.ZodNumber = z.number().int().min(1).max(100)
  private static readonly patterns: z.ZodArray<z.ZodString> = z.array(z.string().min(1))
  private static readonly override: z.ZodType<ImageFile> = z.strictObject({
    path: z.string().min(1),
    quality: AssetConfig.quality.exactOptional(),
    format: z.enum(ImageFormat).exactOptional(),
    enabled: z.boolean().exactOptional(),
  })
  private static readonly images: z.ZodType<ImageConfig> = z.strictObject({
    enabled: z.boolean().default(false),
    quality: AssetConfig.quality.default(80),
    format: z.enum(ImageFormat).default(ImageFormat.Original),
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
      throw new AssetError(
        AssetConfig.file,
        '请导出一个静态配置常量 export const assetConfig: AssetOptions',
      )
    const declaration: ts.VariableDeclaration = Option.getOrThrow(
      Option.fromUndefinedOr(item.value.declarationList.declarations[0]),
    )
    const expression: Option.Option<ts.Expression> = Option.fromUndefinedOr(declaration.initializer)
    if (declaration.name.getText() !== 'assetConfig' || Option.isNone(expression))
      throw new AssetError(AssetConfig.file, '缺少 assetConfig 配置对象')
    const result: z.ZodSafeParseResult<AssetOptions> = AssetConfig.schema.safeParse(
      AssetConfig.literal(expression.value),
    )
    if (!result.success) throw new AssetError(AssetConfig.file, z.prettifyError(result.error))
    return result.data
  }
  /** @throws {AssetError} 对象语法错误时不能采用 TypeScript 恢复出的部分配置。 */
  private static parse(file: string): ts.SourceFile {
    const options: ts.CompilerOptions = { noLib: true, noResolve: true, types: [] }
    const host: ts.CompilerHost = ts.createCompilerHost(options, true)
    const program: ts.Program = ts.createProgram([file], options, host)
    const source: ts.SourceFile = Option.getOrThrow(
      Option.fromUndefinedOr(program.getSourceFile(file)),
    )
    const errors: readonly ts.Diagnostic[] = program.getSyntacticDiagnostics(source)
    if (errors.length > 0)
      throw new AssetError(AssetConfig.file, ts.formatDiagnostics(errors, host))
    return source
  }
  /** @throws {AssetError} 支持文件中只能声明静态数据。 */
  private static literal(this: void, node: ts.Expression): z.util.JSONType {
    if (ts.isSatisfiesExpression(node)) return AssetConfig.literal(node.expression)
    if (ts.isStringLiteralLike(node)) return node.text
    if (ts.isNumericLiteral(node)) return Number(node.text)
    if (node.kind === ts.SyntaxKind.TrueKeyword || node.kind === ts.SyntaxKind.FalseKeyword)
      return node.kind === ts.SyntaxKind.TrueKeyword
    if (ts.isArrayLiteralExpression(node)) return node.elements.map(AssetConfig.literal)
    if (ts.isObjectLiteralExpression(node)) {
      const entries: Map<string, z.util.JSONType> = new Map()
      for (const property of node.properties) {
        if (
          !ts.isPropertyAssignment(property) ||
          !(ts.isIdentifier(property.name) || ts.isStringLiteral(property.name))
        )
          throw new AssetError(AssetConfig.file, '请使用静态属性 ' + property.getText())
        if (entries.has(property.name.text))
          throw new AssetError(AssetConfig.file, '重复配置项 ' + property.name.text)
        entries.set(property.name.text, AssetConfig.literal(property.initializer))
      }
      return Object.fromEntries(entries)
    }
    throw new AssetError(AssetConfig.file, '请使用字面量 ' + node.getText())
  }
}
