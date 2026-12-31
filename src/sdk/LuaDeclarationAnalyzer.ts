import { Option } from 'static-oop-for-aot'
import { createHash, type Hash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import {
  MakerApiKind,
  MakerInvocation,
  type MakerApiEntry,
  type MakerApiFacts,
} from './MakerApiFacts.ts'
/**
 * @need implementation: impl-sdk-init-maker
 */
export class LuaDeclarationAnalyzer {
  /**
   * @need implementation: impl-bun-aot
   */
  private readonly root: string = resolve('workspaces/maker-empty-sdk')
  public static parse(source: string, text: string): MakerApiEntry[] {
    const parser: DeclarationFile = new DeclarationFile(source)
    text.split('\n').forEach((line: string, index: number): void => {
      parser.read(line.trim(), index + 1)
    })
    return parser.entries
  }

  public analyze(): MakerApiFacts {
    const entries: MakerApiEntry[] = []
    const directory: string = join(this.root, '.emmylua')
    const digest: Hash = createHash('sha256')
    const files: string[] = readdirSync(directory, { recursive: true, encoding: 'utf8' })
      .filter((path: string): boolean => path.endsWith('.d.lua'))
      .sort()
    for (const path of files) {
      const file: string = join(directory, path)
      const source: string = relative(this.root, file).replaceAll('\\', '/')
      const text: string = readFileSync(file, 'utf8').replaceAll('\r\n', '\n')
      digest.update(source).update('\0').update(text).update('\0')
      entries.push(...LuaDeclarationAnalyzer.parse(source, text))
    }
    return {
      sourceVersion: readFileSync(join(this.root, 'version.txt'), 'utf8').trim(),
      declarationHash: digest.digest('hex'),
      entries,
    }
  }
}

class DeclarationFile {
  private owner: string = ''
  private pending: string[] = []
  private readonly comments: string[] = []
  private readonly source: string
  public readonly entries: MakerApiEntry[] = []
  public constructor(source: string) {
    this.source = source
  }
  public read(text: string, line: number): void {
    if (text.startsWith('--- ')) {
      this.comments.push(text.slice(4))
      return
    }
    if (text === '') {
      this.comments.length = 0
      return
    }
    if (text.startsWith('---| ')) {
      const entry: Option<MakerApiEntry> = Option.fromUndefined(this.entries.at(-1))
      if (entry.isSome()) entry.value.annotations.push(text.slice(5))
      return
    }
    const split: number = text.indexOf(' ')
    const tag: string = text.slice(0, split)
    const body: string = text.slice(split + 1).trim()
    switch (tag) {
      case '---@class':
        this.owner = body.slice(0, (body + ' ').indexOf(' '))
        this.add(line, MakerApiKind.Class, this.owner, body)
        return
      case '---@alias':
        this.add(line, MakerApiKind.Alias, body.slice(0, (body + ' ').indexOf(' ')), body)
        return
      case '---@field':
        this.add(
          line,
          MakerApiKind.Field,
          body.slice(0, (body + ' ').indexOf(' ')),
          body,
          this.owner,
          MakerInvocation.Instance,
        )
        return
      case '---@operator':
        this.add(
          line,
          MakerApiKind.Operator,
          body.slice(0, body.indexOf(':')),
          body,
          this.owner,
          MakerInvocation.Instance,
        )
        return
      case '---@type':
      case '---@param':
      case '---@return':
      case '---@overload':
      case '---@deprecated':
        this.pending.push(text.slice(3))
        return
      case 'function':
        this.qualified(line, MakerApiKind.Function, body.slice(0, body.indexOf('(')), body)
        return
    }
    if (text.includes('=') && !text.startsWith('--')) {
      const name: string = text.slice(0, text.indexOf('=')).trim()
      if (!name.startsWith('local ')) this.qualified(line, MakerApiKind.Value, name, text)
      this.pending = []
    }
  }
  private qualified(line: number, kind: string, path: string, body: string): void {
    const separator: number = Math.max(path.indexOf('.'), path.indexOf(':'))
    const invocation: string =
      separator < 0
        ? MakerInvocation.Global
        : path.charAt(separator) === ':'
          ? MakerInvocation.Instance
          : MakerInvocation.Static
    this.add(
      line,
      kind,
      path.slice(separator + 1),
      body,
      path.slice(0, Math.max(separator, 0)),
      invocation,
    )
  }
  private add(
    line: number,
    kind: string,
    name: string,
    declaration: string,
    owner: string = '',
    invocation: string = MakerInvocation.Global,
  ): void {
    const annotations: string[] = []
    if (kind === MakerApiKind.Function || kind === MakerApiKind.Value)
      annotations.push(...this.pending.splice(0))
    this.entries.push({
      source: this.source,
      line,
      kind,
      owner,
      name,
      documentation: this.comments.splice(0).join('\n'),
      invocation,
      declaration,
      annotations,
    })
  }
}
