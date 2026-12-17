import ts from 'typescript'
import type { Rule } from 'eslint'
import { z } from 'zod'
import { Option } from 'effect'
export interface ESLintTypeSource {
  readonly program: ts.Program
  readonly source: ts.SourceFile
}

interface ParserProgram {
  readonly program: ts.Program
}

/** @anchor typed-check */
export class TypeScriptPrograms {
  private static readonly checkerMethod: z.ZodType = z.looseObject({
    getTypeChecker: z.function(),
  })
  /** @external-input-exempt ESLint 通用 parserServices 由 TypeScript 解析器注入。 */
  public static fromParser(context: Rule.RuleContext): ESLintTypeSource {
    const schema: z.ZodType<ParserProgram> = z.object({
      program: z.custom<ts.Program>(
        (value: unknown): boolean => TypeScriptPrograms.checkerMethod.safeParse(value).success,
      ),
    })
    const { program }: ParserProgram = schema.parse(context.sourceCode.parserServices)
    return {
      program,
      source: Option.getOrThrow(Option.fromUndefinedOr(program.getSourceFile(context.filename))),
    }
  }
  private static readonly isolatedOptions: ts.CompilerOptions = {
    noLib: true,
    noResolve: true,
    types: [],
  }
  private static readonly sourceCheckers: WeakMap<ts.SourceFile, ts.TypeChecker> = new WeakMap()

  private constructor() {}

  public static singleSource(source: ts.SourceFile): ts.TypeChecker {
    const cached: Option.Option<ts.TypeChecker> = Option.fromUndefinedOr(
      TypeScriptPrograms.sourceCheckers.get(source),
    )
    if (Option.isSome(cached)) return cached.value
    const options: ts.CompilerOptions = TypeScriptPrograms.isolatedOptions
    const host: ts.CompilerHost = {
      ...ts.createCompilerHost(options),
      getSourceFile: (name: string): ReturnType<ts.CompilerHost['getSourceFile']> =>
        name === source.fileName ? source : undefined,
      fileExists: (name: string): boolean => name === source.fileName,
      readFile: (name: string): ReturnType<ts.CompilerHost['readFile']> =>
        name === source.fileName ? source.text : undefined,
    }
    const checker: ts.TypeChecker = ts
      .createProgram([source.fileName], options, host)
      .getTypeChecker()
    TypeScriptPrograms.sourceCheckers.set(source, checker)
    return checker
  }
}
