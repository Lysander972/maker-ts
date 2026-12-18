import ts from 'typescript'
import { resolve } from 'node:path'
import { AuthorProject } from './AuthorProject.ts'
import { Option } from 'effect'
import {
  LuaLibImportKind,
  LuaTarget,
  Transpiler,
  type CompilerOptions,
  type EmitResult,
} from 'typescript-to-lua'

export interface LuaOutputFile {
  readonly path: string
  readonly contents: string
}

export interface TypeScriptToLuaResult {
  readonly files: readonly LuaOutputFile[]
  readonly diagnostics: readonly string[]
  readonly emitSkipped: boolean
}

// @need implementation: impl-typescript-lua-translation
export class TypeScriptToLuaCompiler {
  private readonly transpiler: Transpiler = new Transpiler()
  public compile(
    configFile: string,
    project: AuthorProject = new AuthorProject(configFile),
  ): TypeScriptToLuaResult {
    const files: LuaOutputFile[] = []
    const parsed: ts.ParsedCommandLine = project.config
    const options: CompilerOptions = {
      ...parsed.options,
      luaLibImport: LuaLibImportKind.Inline,
      luaTarget: LuaTarget.Lua51,
      jsx: ts.JsxEmit.React,
      noEmit: false,
      noEmitOnError: true,
      outDir: resolve(project.target, 'scripts'),
    }
    const program: ts.Program = ts.createProgram(
      project.inputs(false),
      options,
      project.luaHost(options),
    )
    const result: EmitResult = this.transpiler.emit({
      program,
      writeFile: (path: string, contents: string): void => {
        files.push({ path, contents })
      },
    })
    const diagnostics: string[] = []
    for (const diagnostic of ts.sortAndDeduplicateDiagnostics([
      ...parsed.errors,
      ...ts.getPreEmitDiagnostics(program),
      ...result.diagnostics,
    ])) {
      const diagnosticFile: Option.Option<ts.SourceFile> = Option.fromUndefinedOr(diagnostic.file)
      const start: Option.Option<number> = Option.fromUndefinedOr(diagnostic.start)
      if (Option.isSome(diagnosticFile) && Option.isSome(start)) {
        const position: ts.LineAndCharacter = diagnosticFile.value.getLineAndCharacterOfPosition(
          start.value,
        )
        diagnostics.push(
          `${diagnosticFile.value.fileName}:${String(position.line + 1)}:${String(position.character + 1)} ${ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n')}`,
        )
      } else diagnostics.push(ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n'))
    }
    return {
      files,
      diagnostics,
      emitSkipped: result.emitSkipped,
    }
  }
}
