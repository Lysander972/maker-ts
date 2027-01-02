import { Option, Dict } from 'static-oop-for-aot'
import type { MetadataResult } from '../application/maker/protocol.ts'
import { createHash, randomInt } from 'node:crypto'
import {
  type Stats,
  existsSync,
  lstatSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from 'node:fs'
import { join, extname } from 'node:path'
import { z } from 'zod'

interface MetadataAuthor {
  readonly id: Option<string>
}

interface MetadataProject {
  readonly author: Option<MetadataAuthor>
  readonly id: Option<string>
  readonly project_id: Option<string>
}

class MetadataError extends Error {
  private readonly label: string = 'MetadataError'
  public override get name(): string {
    return this.label
  }
  public constructor(message: string) {
    super(message)
  }
}
interface MetadataDocument {
  readonly fields: ReadonlyMap<string, z.util.JSONType>
}
interface GeneratedMetadata {
  success: boolean
  projectPath: string
  results: MetadataResult[]
}
export class MakerMetadata {
  /**
   * 为避免技术栈分叉，按 Maker MCP 1.0.1 的资源规则做受控重复实现。
   * UUID v1 使用 26 位随机数、作者和项目摘要及 6 字节毫秒时间。
   * @need implementation: impl-maker-workspace-commands
   */
  public static resourceUuid(author: string, game: string, random: number, time: number): string {
    const header: Buffer = Buffer.alloc(4)
    header.writeUInt32BE(random * 8 + 1)
    const seed: Buffer = Buffer.from('5a3c9f1e7b2d8a4f6c1a9e3b5d2f0100000000', 'hex')
    seed.writeUInt32BE(random, 15)
    const mask: Buffer = createHash('sha256').update(seed).digest()
    const payload: Buffer = Buffer.concat([
      ...[author, game].map((value: string): Buffer =>
        createHash('sha256').update(value).digest().subarray(0, 4),
      ),
      Buffer.alloc(6),
    ])
    payload.writeUIntBE(time, 8, 6)
    for (let i: number = 0; i < payload.length; i += 1)
      payload.writeUInt8(payload.readUInt8(i) ^ mask.readUInt8(i), i)
    return Buffer.concat([header, payload]).toString('base64url')
  }

  private static readonly authorSchema: z.ZodType<MetadataAuthor> = z.object({
    id: z.string().optional().transform(Option.fromUndefined),
  })
  private static readonly projectSchema: z.ZodType<MetadataProject> = z.object({
    author: MakerMetadata.authorSchema.optional().transform(Option.fromUndefined),
    id: z.string().optional().transform(Option.fromUndefined),
    project_id: z.string().optional().transform(Option.fromUndefined),
  })
  private static readonly documentSchema: z.ZodType<MetadataDocument> = z
    .record(z.string(), z.json())
    .transform(Dict.entries)
    .transform((entries: readonly (readonly [string, z.util.JSONType])[]): MetadataDocument => ({
      fields: new Map(entries),
    }))
  private static readonly ignored: Set<string> = new Set([
    '.meta',
    '.tmp',
    '.bak',
    '.swp',
    '.swo',
    '.log',
    '.cache',
    '.pyc',
    '.pyo',
    '.pyd',
    '.ds_store',
    '.thumbs.db',
    '.git',
    '.svn',
    '.hg',
    '.py',
    '.cs',
    '.cpp',
    '.c',
    '.h',
    '.hpp',
    '.cc',
    '.cxx',
    '.m',
    '.mm',
    '.java',
    '.kt',
    '.swift',
    '.rs',
    '.go',
    '.ts',
    '.md',
    '.rst',
    '.sln',
    '.csproj',
    '.vcxproj',
    '.xcodeproj',
    '.pbxproj',
    '.cmake',
    '.makefile',
    '.mk',
    '.gradle',
    '.pro',
    '.bat',
    '.cmd',
    '.ps1',
    '.lnk',
    '.zip',
    '.rar',
    '.7z',
    '.tar',
    '.gz',
    '.bz2',
    '.exe',
    '.dll',
    '.so',
    '.dylib',
    '.a',
    '.lib',
    '.pdb',
    '.gitignore',
    '.gitattributes',
    '.editorconfig',
  ])
  private static readonly scanned: Set<string> = new Set([
    '.xml',
    '.scene',
    '.prefab',
    '.pfb',
    '.material',
    '.mat',
    '.effect',
    '.ui',
    '.layout',
    '.config',
    '.cfg',
    '.settings',
    '.manifest',
    '.state',
    '.json',
    '.jsonc',
    '.fsm',
    '.blendspace',
    '.lua',
  ])
  private static readonly excluded: Set<string> = new Set([
    '__pycache__',
    'node_modules',
    'Build',
    'build',
    'dist',
  ])
  private readonly root: string
  private readonly files: Set<string> = new Set<string>()
  private readonly skipped: Set<string> = new Set<string>()
  private readonly ids: Map<string, string> = new Map<string, string>()
  private readonly author: string
  private readonly game: string
  private readonly known: Set<string> = new Set<string>()
  private readonly existing: Map<string, MetadataDocument> = new Map()

  public constructor(root: string) {
    this.root = root
    const configuration: string = join(root, '.project/project.json')
    if (!existsSync(configuration))
      throw new MetadataError(
        '缺少平台项目资料，请在 TS 游戏工作区运行 maker-ts init 恢复 .project/project.json',
      )
    const data: MetadataProject = MakerMetadata.projectSchema.parse(
      JSON.parse(readFileSync(configuration, 'utf8')),
    )
    const author: Option<string> = data.author.flatMap((v: MetadataAuthor): Option<string> => v.id)
    const game: Option<string> = data.id
      .filter((id: string): boolean => id.length > 0)
      .orElse(data.project_id)
    if (
      author.isNone() ||
      game.isNone() ||
      author.value.trim().length === 0 ||
      game.value.trim().length === 0
    )
      throw new MetadataError(
        '.project/project.json 缺少平台分配的 author.id 和 project_id，请在游戏根目录运行 maker-ts init 同步项目资料',
      )
    this.author = author.value
    this.game = game.value
  }

  private uuid(): string {
    for (let attempt: number = 0; attempt < 100; attempt += 1) {
      const id: string = MakerMetadata.resourceUuid(
        this.author,
        this.game,
        randomInt(2 ** 26),
        Date.now(),
      )
      if (!this.known.has(id)) return id
    }
    throw new MetadataError('生成资源 UUID 时发生重复')
  }

  private collect(name: string): void {
    const file: string = join(this.root, name)
    const stat: Stats = lstatSync(file)
    if (stat.isSymbolicLink()) throw new MetadataError('资源路径包含链接 ' + name)
    if (stat.isDirectory()) {
      for (const child of readdirSync(file))
        if (!child.startsWith('.') && !MakerMetadata.excluded.has(child))
          this.collect(name + '/' + child)
    } else if (stat.isFile()) {
      if (name.endsWith('.lua.map') || MakerMetadata.ignored.has(extname(name).toLowerCase()))
        this.skipped.add(name)
      else this.files.add(name)
      if (this.files.size > 5000) throw new MetadataError('一次最多处理 5000 个资源')
    } else throw new MetadataError('不是普通资源文件 ' + name)
  }

  private collectPath(name: string): void {
    let parent: string = this.root
    for (const part of name.split('/')) {
      if (
        part.length === 0 ||
        part.startsWith('.') ||
        part.includes(':') ||
        part.includes('\\') ||
        MakerMetadata.excluded.has(part)
      )
        throw new MetadataError('资源路径必须在工程内 ' + name)
      parent = join(parent, part)
      if (lstatSync(parent).isSymbolicLink()) throw new MetadataError('资源路径包含链接 ' + name)
    }
    this.collect(name)
  }
  public generate(paths: readonly string[]): GeneratedMetadata {
    for (const name of paths) this.collectPath(name)
    // 校验请求范围内的已有文件，再生成新文件。关联配置与资源共享 UUID 生成器。
    for (const file of this.files) this.readExisting(file)
    for (const file of this.files) if (!this.ids.has(file)) this.record(file, this.uuid())
    const repaired: Set<string> = new Set<string>()
    for (const [file, uuid] of this.ids) if (this.writeMetadata(file, uuid)) repaired.add(file)
    const results: MetadataResult[] = []
    for (const [path, uuid] of this.ids)
      results.push({
        path,
        status: repaired.has(path)
          ? 'repaired'
          : this.existing.has(path)
            ? 'preserved'
            : 'generated',
        metaPath: path + '.meta',
        uuid,
      })
    for (const path of this.skipped) results.push({ path, status: 'skipped' })
    return { success: true, projectPath: this.root, results }
  }
  private writeMetadata(file: string, uuid: string): boolean {
    const previous: Option<MetadataDocument> = Option.fromUndefined(this.existing.get(file))
    const data: Map<string, z.util.JSONType> = new Map(
      previous.mapOr(
        new Map<string, z.util.JSONType>(),
        (document: MetadataDocument): ReadonlyMap<string, z.util.JSONType> => document.fields,
      ),
    )
    data.set('uuid', uuid)
    const suffix: string = extname(file).toLowerCase()
    if (MakerMetadata.scanned.has(suffix)) data.set('path_refs', true)
    // 官方关联规则优先同名 XML，其次 JSON。
    if (suffix !== '.xml' && suffix !== '.json') {
      const stem: string = file.slice(0, file.length - suffix.length)
      const config: Option<string> = Option.fromUndefined(this.ids.get(stem + '.xml')).orElse(
        Option.fromUndefined(this.ids.get(stem + '.json')),
      )
      if (config.isSome()) data.set('config', config.get())
      else data.delete('config')
    }
    const json: string = JSON.stringify(Dict.fromEntries(data), null, 2)
    if (
      previous.isSome() &&
      JSON.stringify(Dict.fromEntries(previous.get().fields), null, 2) === json
    )
      return false
    writeFileSync(join(this.root, file + '.meta'), json, { flag: previous.isSome() ? 'w' : 'wx' })
    return previous.isSome()
  }
  private record(file: string, id: string): void {
    if (this.known.has(id)) throw new MetadataError('重复的资源 UUID ' + file)
    this.known.add(id)
    this.ids.set(file, id)
  }

  private readExisting(file: string): void {
    const meta: string = join(this.root, file + '.meta')
    if (!existsSync(meta)) return
    if (!lstatSync(meta).isFile()) throw new MetadataError('无效的元数据路径 ' + meta)
    // 仅修复编译产物。损坏的旁文件可由本次构建重建，合法扩展字段继续保留。
    const content: string = readFileSync(meta, 'utf8')
    let data: MetadataDocument = { fields: new Map() }
    try {
      const parsed: z.ZodSafeParseResult<MetadataDocument> = MakerMetadata.documentSchema.safeParse(
        JSON.parse(content),
      )
      if (parsed.success) data = parsed.data
    } catch (error: unknown) {
      if (error instanceof SyntaxError) {
        this.existing.set(file, data)
        return
      } else throw error
    }
    this.existing.set(file, data)
    const id: Option<NonNullable<z.util.JSONType>> = Option.fromNullable(data.fields.get('uuid'))
    if (
      id.isSome() &&
      typeof id.value === 'string' &&
      id.value.length === 24 &&
      Buffer.from(id.value, 'base64url').toString('base64url') === id.value
    )
      this.record(file, id.value)
  }
}
