import ts from 'typescript'
import { dirname, resolve } from 'node:path'
import { Option } from 'effect'
import { LuaLibImportKind, LuaTarget, transpileProject } from 'typescript-to-lua'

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
  private readonly transpile: typeof transpileProject = transpileProject

  public compile(configFile: string): TypeScriptToLuaResult {
    const files: LuaOutputFile[] = []
    const result: ReturnType<typeof transpileProject> = this.transpile(
      configFile,
      {
        luaLibImport: LuaLibImportKind.Inline,
        luaTarget: LuaTarget.Lua51,
        jsx: ts.JsxEmit.React,
        noEmit: false,
        noEmitOnError: true,
        outDir: resolve(dirname(configFile), 'build-artifacts'),
      },
      (path: string, contents: string): void => {
        files.push({ path, contents })
      },
    )
    const diagnostics: string[] = []
    for (const diagnostic of result.diagnostics) {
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
