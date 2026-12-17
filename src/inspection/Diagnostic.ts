import { Option } from 'effect'
import ts from 'typescript'
import { relative } from 'node:path'

export interface Diagnostic {
  readonly file: string
  readonly line: number
  readonly column: number
  readonly rule: string
  readonly message: string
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
    const source: Option.Option<ts.SourceFile> = Option.fromUndefinedOr(error.file)
    const position: ts.LineAndCharacter =
      Option.isSome(source) && typeof error.start === 'number'
        ? source.value.getLineAndCharacterOfPosition(error.start)
        : { line: 0, character: 0 }
    this.findings.push({
      file: Option.isSome(source) ? this.path(source.value.fileName) : 'tsconfig.json',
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
      file: this.path(source.fileName),
      line: line + 1,
      column: character + 1,
      rule,
      message,
    })
  }
}
