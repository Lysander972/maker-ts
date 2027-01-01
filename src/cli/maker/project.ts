import type { AssetError } from '../../compiler/AssetConfig.ts'
import { Option } from 'static-oop-for-aot'
import { MakerPackage } from '../../workspace/MakerPackage.ts'
import {
  existsSync,
  lstatSync,
  readFileSync,
  mkdirSync,
  writeFileSync,
  copyFileSync,
} from 'node:fs'
import { execFileSync } from 'node:child_process'
import { ProjectScaffolder } from '../../workspace/ProjectScaffolder.ts'
import { MakerConfiguration } from '../../compiler/MakerConfiguration.ts'
import { resolve } from 'node:path'
import { z } from 'zod'
export class InitializationError extends Error {
  private readonly label: string = 'InitializationError'
  public override get name(): string {
    return this.label
  }
  public constructor(message: string) {
    super(message)
  }
}
interface AppBinding {
  readonly appId: string
}
interface ProjectBinding {
  readonly project_id: string
}
import type { ProjectMetadata } from './protocol.ts'

/**
 * @need implementation: impl-maker-workspace-commands
 */
export class MakerProject {
  private constructor() {}

  public static target(root: string = process.cwd()): string {
    return resolve(root)
  }

  private static readonly binding: z.ZodType<AppBinding> = z.object({
    appId: z
      .string()
      .trim()
      .min(1)
      .refine((id: string): boolean => !id.startsWith('-')),
  })
  private static readonly projectBinding: z.ZodType<ProjectBinding> = z.object({
    project_id: z.string(),
  })
  private static readonly metadata: z.ZodType<ProjectMetadata> = z.looseObject({
    project_id: z.string().exactOptional(),
    author: z.looseObject({}).exactOptional(),
    taptap_publish: z.looseObject({}).exactOptional(),
  })
  public static appId(root: string = process.cwd()): string {
    return MakerProject.binding.parse(JSON.parse(readFileSync(resolve(root, 'maker.json'), 'utf8')))
      .appId
  }

  public static bindingId(root: string = process.cwd()): string {
    const project: string = resolve(this.target(root), '.maker-mcp/config.json')
    const config: ProjectBinding = MakerProject.projectBinding.parse(
      JSON.parse(readFileSync(project, 'utf8')),
    )
    return config.project_id
  }

  public static boundApp(root: string = process.cwd()): string {
    const project: string = resolve(this.target(root), '.maker-mcp/config.json')
    if (!existsSync(resolve(root, 'maker.json')) || !existsSync(project))
      throw new InitializationError(
        existsSync(resolve(root, 'maker.json'))
          ? '在 TS 游戏工作区根目录运行 npm run init 恢复绑定'
          : '在 TS 游戏工作区根目录运行 npm run init -- --app-id ID 绑定项目',
      )
    const appId: string = this.appId(root)
    const id: string = this.bindingId(root)
    if (id !== appId)
      throw new InitializationError(
        'Maker 工程与 maker.json 的项目 ID 不一致，当前绑定 ' +
          id +
          '，maker.json 记录 ' +
          appId +
          '。请在游戏根目录核对 maker.json',
      )
    return appId
  }

  // 绑定和二维码确认只补齐缺失的身份与发布字段。
  public static completeProject(root: string, provided: object): void {
    const file: string = resolve(root, '.project/project.json')
    const current: ProjectMetadata = MakerProject.metadata.parse(
      JSON.parse(readFileSync(file, 'utf8')),
    )
    const incoming: ProjectMetadata = MakerProject.metadata.parse(provided)
    const suppliedId: Option<string> = Option.fromUndefined(incoming.project_id)
    const suppliedAuthor: Option<object> = Option.fromUndefined(incoming.author)
    const publication: Option<object> = Option.fromUndefined(incoming.taptap_publish)
    const merged: ProjectMetadata = {
      ...current,
      ...(suppliedId.isSome() && Option.fromUndefined(current.project_id).isNone()
        ? { project_id: suppliedId.get() }
        : {}),
      ...(suppliedAuthor.isSome() && Option.fromUndefined(current.author).isNone()
        ? { author: suppliedAuthor.get() }
        : {}),
      ...(publication.isSome()
        ? {
            taptap_publish: {
              ...publication.get(),
              ...Option.fromUndefined(current.taptap_publish).getOr({}),
            },
          }
        : {}),
    }
    if (JSON.stringify(merged) !== JSON.stringify(current))
      writeFileSync(file, JSON.stringify(merged, null, 2) + '\n')
  }
  /**
   * @throws {AssetError}
   */
  public static initialize(root: string, fetched: boolean): void {
    for (const folder of ['.project', '.maker/schemas', 'built-assets', 'scripts']) {
      const dir: string = resolve(root, folder)
      if (existsSync(dir) && lstatSync(dir).isSymbolicLink())
        throw new InitializationError('初始化目录不能是链接 ' + dir)
      mkdirSync(dir, { recursive: true })
    }
    for (const name of MakerConfiguration.names) {
      for (const path of [
        '.project/' + name + '.json',
        '.maker/schemas/' + name + '.schema.json',
      ]) {
        const file: string = resolve(root, path)
        if (!existsSync(file))
          copyFileSync(new URL('templates/game/' + path, MakerPackage.locate()), file)
        else if (lstatSync(file).isSymbolicLink())
          throw new InitializationError('配置文件不能是链接 ' + file)
      }
    }
    ProjectScaffolder.updateGuide(
      root,
      readFileSync(new URL('templates/game/AGENTS.md', MakerPackage.locate()), 'utf8').replaceAll(
        '\r\n',
        '\n',
      ),
    )
    if (fetched && existsSync(resolve(root, '.git'))) MakerProject.mergeRemoteProject(root)
    MakerConfiguration.load(root)
  }
  private static mergeRemoteProject(root: string): void {
    const git = (...args: string[]): string =>
      execFileSync('git', ['-C', root, ...args], { windowsHide: true, encoding: 'utf8' })
    if (
      git('branch', '-r', '--list', 'origin/main').trim().length > 0 &&
      git('ls-tree', '--name-only', 'origin/main', '--', '.project/project.json').trim().length > 0
    )
      this.completeProject(
        root,
        MakerProject.metadata.parse(JSON.parse(git('show', 'origin/main:.project/project.json'))),
      )
  }
}
