import { readFileSync } from 'node:fs'
import { posix, resolve, matchesGlob } from 'node:path'
import { SaxesParser, type SaxesAttribute } from 'saxes'
import ts from 'typescript'
import { AssetError } from './AssetConfig.ts'
import type { AssetOptions } from './AssetOptions.d.ts'

/**
 * @need implementation: impl-asset-build
 */
export class AssetDependencies {
  public readonly retained: Set<string> = new Set()
  public readonly fixed: Set<string> = new Set()
  private readonly paths: ReadonlySet<string>
  private readonly directory: string
  private static readonly documents: ReadonlySet<string> = new Set([
    '.json',
    '.jsonc',
    '.fsm',
    '.blendspace',
    '.gltf',
  ])
  private static readonly xml: ReadonlySet<string> = new Set([
    '.xml',
    '.plist',
    '.fnt',
    '.tmx',
    '.tsx',
    '.svg',
  ])
  public constructor(directory: string, paths: readonly string[]) {
    this.directory = directory
    this.paths = new Set(paths)
  }
  /**
   * 引用文件解析失败时报告资源路径。
   * @throws {AssetError}
   */
  public collect(roots: Iterable<string>, options: AssetOptions, transform: boolean): void {
    for (const file of options.prune.enabled ? roots : this.paths) this.retained.add(file)
    if (!options.prune.enabled && !options.images.enabled && !transform) return
    for (const file of this.paths)
      if (options.prune.keep.some((pattern: string): boolean => matchesGlob(file, pattern)))
        this.pin(file)
    for (const file of this.retained) this.visit(file)
  }
  private pin(file: string): void {
    if (!this.paths.has(file)) return
    this.retained.add(file)
    this.fixed.add(file)
  }
  private link(owner: string, value: string): void {
    const path: string = value.replaceAll('\\', '/')
    this.pin(posix.normalize(path))
    this.pin(posix.join(posix.dirname(owner), path))
    if (path.startsWith('assets/')) this.pin(path.slice(7))
  }
  /**
   * 无法解析引用文件时报告来源。
   * @throws {AssetError}
   */
  private visit(file: string): void {
    const suffix: string = posix.extname(file).toLowerCase()
    const stem: string = file.slice(0, -suffix.length)
    if (suffix === '.skel' || suffix === '.json' || suffix === '.spine') {
      this.pin(stem + '.atlas')
      this.pin(stem + '.atlas.txt')
    }
    if (suffix === '.png' || suffix === '.jpg' || suffix === '.webp' || suffix === '.jpeg') {
      if (this.paths.has(stem + '.xml')) {
        this.pin(stem + '.xml')
        this.fixed.add(file)
      }
      return
    }
    const atlas: boolean = suffix === '.atlas' || file.endsWith('.atlas.txt')
    const xml: boolean = AssetDependencies.xml.has(suffix)
    if (!atlas && !xml && !AssetDependencies.documents.has(suffix)) return
    const text: string = readFileSync(resolve(this.directory, file), 'utf8')
    try {
      if (atlas) this.atlas(file, text)
      else if (xml && text.trimStart().startsWith('<')) this.attributes(file, text)
      else this.strings(file, text)
    } catch (error: unknown) {
      if (error instanceof Error) throw new AssetError(file, error.message, { cause: error })
      else {
        throw error
      }
    }
  }
  private atlas(file: string, text: string): void {
    let page: boolean = true
    for (const row of text.split('\n')) {
      const line: string = row.trim()
      if (page && line.length > 0) this.link(file, line)
      page = line.length === 0
    }
  }
  private attributes(file: string, text: string): void {
    const parser: SaxesParser = new SaxesParser()
    parser.on('attribute', (attr: SaxesAttribute): void => {
      this.link(file, attr.value)
    })
    parser.on('text', (value: string): void => {
      this.link(file, value.trim())
    })
    parser.write(text).close()
  }
  private strings(file: string, text: string): void {
    const scanner: ts.Scanner = ts.createScanner(
      ts.ScriptTarget.Latest,
      true,
      ts.LanguageVariant.Standard,
      text,
    )
    while (scanner.scan() !== ts.SyntaxKind.EndOfFileToken) {
      if (scanner.getToken() !== ts.SyntaxKind.StringLiteral) continue
      const value: string = scanner.getTokenValue()
      if (scanner.lookAhead((): boolean => scanner.scan() !== ts.SyntaxKind.ColonToken))
        this.link(file, value)
    }
  }
}
