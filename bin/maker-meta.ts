import { createHash, randomInt } from 'node:crypto'
import { existsSync, lstatSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join, extname } from 'node:path'
import { z } from 'zod'

interface MetadataAuthor {
  readonly id?: string | undefined
}

interface MetadataProject {
  readonly author?: MetadataAuthor | undefined
  readonly id?: string | undefined
  readonly project_id?: string | undefined
}

/**
 * 为避免技术栈分叉，按 Maker MCP 1.0.1 的资源规则做受控重复实现。
 * UUID v1 使用 26 位随机数、作者和项目摘要及 6 字节毫秒时间。
 * @need implementation: impl-maker-workspace-commands
 */
export function resourceUuid(author: string, game: string, random: number, time: number): string {
  const header = Buffer.alloc(4)
  header.writeUInt32BE(random * 8 + 1)
  const seed = Buffer.from('5a3c9f1e7b2d8a4f6c1a9e3b5d2f0100000000', 'hex')
  seed.writeUInt32BE(random, 15)
  const mask = createHash('sha256').update(seed).digest()
  const payload = Buffer.concat([
    ...[author, game].map((value) => createHash('sha256').update(value).digest().subarray(0, 4)),
    Buffer.alloc(6),
  ])
  payload.writeUIntBE(time, 8, 6)
  for (let i = 0; i < payload.length; i++) payload[i] = payload[i]! ^ mask[i]!
  return Buffer.concat([header, payload]).toString('base64url')
}

export class MakerMetadata {
  private static readonly authorSchema: z.ZodType<MetadataAuthor> = z.object({
    id: z.string().optional(),
  })
  private static readonly projectSchema: z.ZodType<MetadataProject> = z.object({
    author: MakerMetadata.authorSchema.optional(),
    id: z.string().optional(),
    project_id: z.string().optional(),
  })
  private static readonly documentSchema: z.ZodType<Record<string, z.util.JSONType>> = z.record(
    z.string(),
    z.json(),
  )
  private static readonly ignored = new Set([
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
  private static readonly scanned = new Set([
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
  private static readonly excluded = new Set([
    '__pycache__',
    'node_modules',
    'Build',
    'build',
    'dist',
  ])
  private readonly root: string
  private readonly files = new Set<string>()
  private readonly skipped = new Set<string>()
  private readonly ids = new Map<string, string>()
  private readonly author: string
  private readonly game: string
  private readonly known = new Set<string>()
  private readonly existing = new Map<string, Record<string, z.util.JSONType>>()

  public constructor(root: string) {
    this.root = root
    const configuration = join(root, '.project/project.json')
    if (!existsSync(configuration))
      throw new Error(
        '缺少平台项目资料，请在 TS 游戏工作区运行 maker-ts init 恢复 .project/project.json',
      )
    const data: MetadataProject = MakerMetadata.projectSchema.parse(
      JSON.parse(readFileSync(configuration, 'utf8')),
    )
    const author = data.author?.id
    const game = data.id || data.project_id
    if (typeof author !== 'string' || !author.trim() || typeof game !== 'string' || !game.trim())
      throw new Error(
        '.project/project.json 缺少平台分配的 author.id 和 project_id，请在游戏根目录运行 maker-ts init 同步项目资料',
      )
    this.author = author
    this.game = game
  }

  private uuid(): string {
    for (let attempt = 0; attempt < 100; attempt++) {
      const id = resourceUuid(this.author, this.game, randomInt(2 ** 26), Date.now())
      if (!this.known.has(id)) return id
    }
    throw new Error('生成资源 UUID 时发生重复')
  }

  private collect(name: string): void {
    const file = join(this.root, name)
    const stat = lstatSync(file)
    if (stat.isSymbolicLink()) throw new Error('资源路径包含链接 ' + name)
    if (stat.isDirectory()) {
      for (const child of readdirSync(file))
        if (!child.startsWith('.') && !MakerMetadata.excluded.has(child))
          this.collect(name + '/' + child)
    } else if (stat.isFile()) {
      if (name.endsWith('.lua.map') || MakerMetadata.ignored.has(extname(name).toLowerCase()))
        this.skipped.add(name)
      else this.files.add(name)
      if (this.files.size > 5000) throw new Error('一次最多处理 5000 个资源')
    } else throw new Error('不是普通资源文件 ' + name)
  }

  public generate(paths: string[]) {
    for (const name of paths) {
      let parent = this.root
      for (const part of name.split('/')) {
        if (
          !part ||
          part.startsWith('.') ||
          part.includes(':') ||
          part.includes('\\') ||
          MakerMetadata.excluded.has(part)
        )
          throw new Error('资源路径必须在工程内 ' + name)
        parent = join(parent, part)
        if (lstatSync(parent).isSymbolicLink()) throw new Error('资源路径包含链接 ' + name)
      }
      this.collect(name)
    }
    // 校验请求范围内的已有文件，再生成新文件。关联配置与资源共享 UUID 生成器。
    for (const file of this.files) this.readExisting(file)
    for (const file of this.files) if (!this.ids.has(file)) this.record(file, this.uuid())
    const repaired = new Set<string>()
    for (const [file, uuid] of this.ids) {
      const suffix = extname(file).toLowerCase()
      const previous = this.existing.get(file)
      const data: Record<string, z.util.JSONType> = { ...previous, uuid }
      if (MakerMetadata.scanned.has(suffix)) data.path_refs = true
      // 官方关联规则优先同名 XML，其次 JSON。
      if (suffix !== '.xml' && suffix !== '.json') {
        const stem = file.slice(0, file.length - suffix.length)
        const config = this.ids.get(stem + '.xml') || this.ids.get(stem + '.json')
        if (config) data.config = config
        else delete data.config
      }
      if (
        previous &&
        previous.uuid === uuid &&
        previous.config === data.config &&
        previous.path_refs === data.path_refs
      )
        continue
      if (previous) repaired.add(file)
      writeFileSync(join(this.root, file + '.meta'), JSON.stringify(data, null, 2), {
        flag: previous ? 'w' : 'wx',
      })
    }
    const results: { path: string; status: string; metaPath?: string; uuid?: string }[] = []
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
  private record(file: string, id: string): void {
    if (this.known.has(id)) throw new Error('重复的资源 UUID ' + file)
    this.known.add(id)
    this.ids.set(file, id)
  }

  private readExisting(file: string): void {
    const meta = join(this.root, file + '.meta')
    if (!existsSync(meta)) return
    if (!lstatSync(meta).isFile()) throw new Error('无效的元数据路径 ' + meta)
    // 仅修复编译产物。损坏的旁文件可由本次构建重建，合法扩展字段继续保留。
    const content = readFileSync(meta, 'utf8')
    let data: Record<string, z.util.JSONType> = {}
    try {
      const parsed = MakerMetadata.documentSchema.safeParse(JSON.parse(content))
      if (parsed.success) data = parsed.data
    } catch (error) {
      if (!(error instanceof SyntaxError)) throw error
    }
    this.existing.set(file, data)
    const id = data.uuid
    if (
      typeof id === 'string' &&
      id.length === 24 &&
      Buffer.from(id, 'base64url').toString('base64url') === id
    )
      this.record(file, id)
  }
}
