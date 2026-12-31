import { Option } from 'static-oop-for-aot'
import assert from 'node:assert/strict'
import ts from 'typescript'
import type { Rule } from 'eslint'
import { z } from 'zod'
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
    const sourceFile: Option<ts.SourceFile> = Option.fromUndefined(
      program.getSourceFile(context.filename),
    )
    assert.ok(sourceFile.isSome())
    return {
      program,
      source: sourceFile.value,
    }
  }

  private constructor() {}
}
