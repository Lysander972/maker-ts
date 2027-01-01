import type { MakerLibrary } from './protocol.ts'
import type { AssetError } from '../../src/compiler/AssetConfig.ts'
import { Dict, Option } from 'static-oop-for-aot'
import { MakerPackage } from '../package-context.ts'
import {
  existsSync,
  lstatSync,
  readFileSync,
  mkdirSync,
  writeFileSync,
  copyFileSync,
} from 'node:fs'
import { execFileSync } from 'node:child_process'
import { InitCommand } from '../../src/cli/InitCommand.ts'
import { GitWorkspaceAdapter } from '../../src/infrastructure/GitWorkspaceAdapter.ts'
import { ProjectScaffolder } from '../../src/workspace/ProjectScaffolder.ts'
import { MakerConfiguration } from '../../src/compiler/MakerConfiguration.ts'
import { dirname, resolve } from 'node:path'
import { z } from 'zod'
class InitializationError extends Error {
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
interface DevManifest {
  readonly devDependencies: readonly string[]
}

import { CloudWorkspace } from '../cloud.ts'
import { MakerAdapter, type Request } from './library.ts'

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

/**
 * @need implementation: impl-scaffold-complete
 * @need implementation: impl-tsx-ui-json-transpiler
 * @need implementation: impl-maker-workspace-commands
 */
export class MakerInitializer {
  private static readonly manifest: z.ZodType<DevManifest> = z.object({
    devDependencies: z.record(z.string(), z.string()).default({}).transform(Dict.keys),
  })
  private readonly bind: MakerLibrary['runInit']
  private readonly inContainer: (root: string) => boolean
  private readonly install: (root: string) => void
  public constructor(
    bind: MakerInitializer['bind'] = MakerAdapter.load().runInit,
    inContainer: (root: string) => boolean = CloudWorkspace.cloudWorkspace,
    install: (root: string) => void = MakerInitializer.installDependencies,
  ) {
    this.install = install
    this.bind = bind
    this.inContainer = inContainer
  }

  /**
   * @need implementation: impl-maker-takeover
   */
  private static installDependencies(this: void, root: string): void {
    const args: string[] = ['install', '--include=dev', '--no-audit', '--no-fund']
    if (process.platform === 'win32') {
      const npm: string = resolve(dirname(process.execPath), 'node_modules/npm/bin/npm-cli.js')
      execFileSync(process.execPath, [npm, ...args], {
        cwd: root,
        windowsHide: true,
        stdio: 'inherit',
      })
    } else execFileSync('npm', [...args], { cwd: root, windowsHide: true, stdio: 'inherit' })
  }

  /**
   * @need implementation: impl-cloud-workflow
   * @throws {AssetError}
   */
  private initialize(target: string, fetched: boolean): void {
    const manifest: string = resolve(target, 'package.json')
    const before: string = existsSync(manifest) ? readFileSync(manifest, 'utf8') : ''
    new InitCommand(new ProjectScaffolder(), new GitWorkspaceAdapter()).run(true)
    MakerProject.initialize(target, fetched)
    const after: string = readFileSync(manifest, 'utf8')
    const dependencies: readonly string[] = MakerInitializer.manifest.parse(
      JSON.parse(after),
    ).devDependencies
    if (
      before !== after ||
      !existsSync(resolve(target, 'package-lock.json')) ||
      dependencies.some(
        (name: string): boolean =>
          !existsSync(resolve(target, 'node_modules', name, 'package.json')),
      )
    )
      this.install(target)
  }
  /** @throws {AssetError} */
  private takeover(target: string, selection: readonly string[]): number {
    if (selection.length > 0) {
      console.error('容器使用宿主当前项目，运行 npm run init 补齐工作区文件。')
      return 2
    }
    this.initialize(target, false)
    console.log('已接管当前容器项目。')
    return 0
  }
  private static createRequest(selection: readonly string[]): boolean {
    return (
      selection.length === 3 &&
      Option.fromUndefined(selection[0]).getOr('') === '--create' &&
      Option.fromUndefined(selection[1]).getOr('') === '--name'
    )
  }
  /** @throws {AssetError} */
  public async run(args: readonly string[]): Promise<number> {
    let selection: readonly string[] = args
    const target: string = MakerProject.target()
    if (this.inContainer(target)) return this.takeover(target, selection)
    const config: string = resolve('maker.json')
    const bound: boolean = existsSync(config)
    const legacyBinding: boolean = existsSync(resolve(target, '.maker-mcp/config.json'))
    if (!bound && legacyBinding && selection.length === 0)
      selection = ['--app-id', MakerProject.bindingId(target)]
    if (bound) {
      if (lstatSync(config).isSymbolicLink() || selection.length > 0) return 2
      selection = ['--app-id', MakerProject.appId()]
    }
    const reuse: boolean =
      selection.length === 2 && Option.fromUndefined(selection[0]).getOr('') === '--app-id'
    const create: boolean = MakerInitializer.createRequest(selection)
    const value: string = Option.fromUndefined(selection.at(-1)).getOr('').trim()
    if ((!create && !reuse) || value.length === 0 || value.startsWith('-')) {
      console.error('首次使用请指定 --app-id ID 或 --create --name 名称')
      return 2
    }
    const binding: string = resolve(target, '.maker-mcp')
    if (existsSync(binding) && lstatSync(binding).isSymbolicLink())
      throw new InitializationError('绑定目录不能是链接')
    if (legacyBinding) return this.reuse(target, config, bound, value)
    const request: Request = MakerAdapter.load().parseArgs([
      'init',
      '--target-dir',
      target,
      ...selection,
      '--skip-confirm',
    ])
    const appId: string = await this.bind(request, { json: true, silent: true })
    if (reuse && appId !== value) throw new InitializationError('Maker 返回了不同项目')
    if (!bound) writeFileSync(config, JSON.stringify({ appId }, null, 2) + '\n', { flag: 'wx' })
    this.initialize(target, true)
    console.log('Maker 已绑定 ' + appId)
    return 0
  }

  /** @throws {AssetError} */
  private reuse(target: string, config: string, bound: boolean, value: string): number {
    const id: string = MakerProject.bindingId()
    if (id !== value) {
      console.error(
        'Maker 工程与 maker.json 的项目 ID 不一致，当前绑定 ' + id + '，maker.json 记录 ' + value,
      )
      return 1
    }
    this.initialize(target, false)
    if (!bound) writeFileSync(config, JSON.stringify({ appId: id }, null, 2) + '\n', { flag: 'wx' })
    console.log('已接管 Maker 项目 ' + value)
    return 0
  }
}
