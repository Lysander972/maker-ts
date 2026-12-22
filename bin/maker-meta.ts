import { createHash, randomInt } from 'node:crypto'
import {
  existsSync,
  lstatSync,
  readFileSync,
  readdirSync,
  writeFileSync,
  copyFileSync,
} from 'node:fs'
import { join, extname } from 'node:path'

// @need implementation: impl-maker-workspace-commands
// 0.0.47 内置 ProjectBuilder 只提供解释器实现。保持资源 ID 的版本、字段与关联规则。
export class MakerMetadata {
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
  private readonly identity: Buffer

  public constructor(root: string) {
    this.root = root
    const configuration = join(root, 'build-artifacts/.project/project.json')
    if (!existsSync(configuration))
      throw new Error(
        '缺少平台项目资料，请在 TS 游戏工作区运行 maker-ts init 恢复 config/project.ts',
      )
    const project = JSON.parse(readFileSync(configuration, 'utf8'))
    const author = project.author?.id
    const game = project.id || project.project_id
    if (typeof author !== 'string' || !author.trim() || typeof game !== 'string' || !game.trim())
      throw new Error(
        'config/project.ts 缺少平台分配的 author.id 和 project_id，请在游戏根目录运行 maker-ts init 同步项目资料',
      )
    this.identity = Buffer.concat(
      [author, game].map((value) => createHash('sha256').update(value).digest().subarray(0, 4)),
    )
  }

  private uuid(): string {
    const random = randomInt(2 ** 26)
    const header = Buffer.alloc(4)
    header.writeUInt32BE(random * 8 + 1)
    const seed = Buffer.from('5a3c9f1e7b2d8a4f6c1a9e3b5d2f0100000000', 'hex')
    seed.writeUInt32BE(random, 15)
    const mask = createHash('sha256').update(seed).digest()
    const payload = Buffer.concat([this.identity, Buffer.alloc(6)])
    payload.writeUIntBE(Date.now(), 8, 6)
    for (let i = 0; i < payload.length; i++) payload[i] = payload[i]! ^ mask[i]!
    return Buffer.concat([header, payload]).toString('base64url')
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
      if (MakerMetadata.ignored.has(extname(name).toLowerCase())) this.skipped.add(name)
      else this.files.add(name)
      if (this.files.size + this.skipped.size > 5000) throw new Error('一次最多处理 5000 个文件')
    } else throw new Error('不是普通资源文件 ' + name)
  }

  public generate(paths: string[]) {
    for (const name of paths) {
      if (name !== 'assets' && !name.startsWith('assets/'))
        throw new Error('资源路径必须位于 assets/ ' + name)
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
    const associated = new Map<string, string>()
    const existing = new Set<string>()
    const known = new Set<string>()
    for (const file of this.files) {
      const meta = join(this.root, file + '.meta')
      // 旧工程已有的 UUID 由 Maker 分配，首次处理对应源资源时沿用。
      const previous = join(this.root, 'build-artifacts', file + '.meta')
      if (!existsSync(meta) && existsSync(previous) && lstatSync(previous).isFile())
        copyFileSync(previous, meta)
      if (existsSync(meta)) {
        if (!lstatSync(meta).isFile()) throw new Error('无效的元数据路径 ' + meta)
        const id = JSON.parse(readFileSync(meta, 'utf8')).uuid
        if (
          typeof id !== 'string' ||
          id.length !== 24 ||
          Buffer.from(id, 'base64url').toString('base64url') !== id ||
          known.has(id)
        )
          throw new Error('无效或重复的资源 UUID ' + file)
        known.add(id)
        existing.add(file)
        this.ids.set(file, id)
        continue
      }
      this.ids.set(file, this.uuid())
      const ext = extname(file)
      if (['.json', '.xml'].includes(ext.toLowerCase())) continue
      for (const suffix of ['.xml', '.json']) {
        const config = file.slice(0, file.length - ext.length) + suffix
        const absolute = join(this.root, config)
        if (!existsSync(absolute)) continue
        if (!lstatSync(absolute).isFile()) throw new Error('无效的关联配置 ' + config)
        this.files.add(config)
        associated.set(file, config)
        break
      }
    }
    const results: { path: string; status: string; metaPath?: string; uuid?: string }[] = []
    for (const [path, uuid] of this.ids) {
      const metaPath = path + '.meta'
      const config = associated.get(path)
      if (!existing.has(path)) {
        const data = {
          uuid,
          ...(config ? { config: this.ids.get(config) } : {}),
          ...(MakerMetadata.scanned.has(extname(path).toLowerCase()) ? { path_refs: true } : {}),
        }
        writeFileSync(join(this.root, metaPath), JSON.stringify(data, null, 2), { flag: 'wx' })
      }
      results.push({ path, status: existing.has(path) ? 'preserved' : 'generated', metaPath, uuid })
    }
    for (const path of this.skipped) results.push({ path, status: 'skipped' })
    return { success: true, projectPath: this.root, results }
  }
}
