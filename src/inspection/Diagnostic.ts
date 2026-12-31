import { Option } from 'static-oop-for-aot'
import ts from 'typescript'
import { relative } from 'node:path'

export interface Diagnostic {
  readonly file: string
  readonly line: number
  readonly column: number
  readonly rule: string
  readonly message: string
  readonly severity: number
}

export class Diagnostics {
  private readonly root: string
  public readonly findings: Diagnostic[] = []

  public constructor(root: string) {
    this.root = root
  }

  public path(file: string): string {
    return relative(this.root, file).replaceAll('\\', '/')
  }

  public compiler(error: ts.Diagnostic): void {
    const source: Option<ts.SourceFile> = Option.fromUndefined(error.file)
    const start: Option<number> = Option.fromUndefined(error.start)
    const position: ts.LineAndCharacter =
      source.isSome() && start.isSome()
        ? source.value.getLineAndCharacterOfPosition(start.value)
        : { line: 0, character: 0 }
    this.findings.push({
      severity: 2,
      file: source.isSome() ? this.path(source.value.fileName) : 'tsconfig.json',
      line: position.line + 1,
      column: position.character + 1,
      rule: 'TS' + String(error.code),
      message: ts.flattenDiagnosticMessageText(error.messageText, '\n'),
    })
  }

  public report(node: ts.Node, rule: string, message: string): void {
    const source: ts.SourceFile = node.getSourceFile()
    const { line, character }: ts.LineAndCharacter = source.getLineAndCharacterOfPosition(
      node.getStart(source),
    )
    this.findings.push({
      severity: 2,
      file: this.path(source.fileName),
      line: line + 1,
      column: character + 1,
      rule,
      message,
    })
  }
}
