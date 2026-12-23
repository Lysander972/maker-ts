import {
  existsSync,
  lstatSync,
  readFileSync,
  mkdirSync,
  readdirSync,
  writeFileSync,
  copyFileSync,
} from 'node:fs'
import { execFileSync } from 'node:child_process'
import { MakerConfiguration } from '../../../src/compiler/MakerConfiguration.ts'
import { AssetConfig } from '../../../src/compiler/AssetConfig.ts'
import ts from 'typescript'
import prettier from 'prettier'
import { resolve } from 'node:path'
import { z } from 'zod'
import { makerLibrary } from './library.ts'

/**
 * @need implementation: impl-maker-workspace-commands
 */
export class MakerProject {
  private constructor() {}

  public static target(root = process.cwd()): string {
    const target = resolve(root, 'build-artifacts')
    if (existsSync(target) && lstatSync(target).isSymbolicLink())
      throw new Error('build-artifacts 必须是项目内的实际目录')
    return target
  }

  public static appId(root = process.cwd()): string {
    const binding = z.object({
      appId: z
        .string()
        .trim()
        .min(1)
        .refine((id) => !id.startsWith('-')),
    })
    return binding.parse(JSON.parse(readFileSync(resolve(root, 'maker.json'), 'utf8'))).appId
  }

  public static bindingId(root = process.cwd()): string {
    const project = resolve(this.target(root), '.maker-mcp/config.json')
    const config = z
      .object({ project_id: z.string() })
      .parse(JSON.parse(readFileSync(project, 'utf8')))
    return config.project_id
  }

  public static boundApp(root = process.cwd()): string {
    const project = resolve(this.target(root), '.maker-mcp/config.json')
    if (!existsSync(resolve(root, 'maker.json')) || !existsSync(project))
      throw new Error(
        existsSync(resolve(root, 'maker.json'))
          ? '在 TS 游戏工作区根目录运行 maker-ts init 恢复绑定'
          : '在 TS 游戏工作区根目录运行 maker-ts init --app-id ID 绑定项目',
      )
    const appId = this.appId(root)
    const id = this.bindingId(root)
    if (id !== appId)
      throw new Error(
        'Maker 工程与 maker.json 的项目 ID 不一致，当前绑定 ' +
          id +
          '，maker.json 记录 ' +
          appId +
          '。请在游戏根目录核对 maker.json',
      )
    return appId
  }

  private static template(name: string): string {
    return readFileSync(new URL('../config/' + name, import.meta.url), 'utf8').replaceAll(
      '\r\n',
      '\n',
    )
  }

  public static async source(name: string, data: Record<string, unknown>): Promise<string> {
    const type = MakerConfiguration.types.get(name)!
    return prettier.format(
      'import type { ' +
        type +
        " } from './MakerOptions.d.ts'\n\nexport const " +
        name +
        ': ' +
        type +
        ' = ' +
        JSON.stringify(data),
      { parser: 'typescript', singleQuote: true, semi: false, printWidth: 100 },
    )
  }

  // 只补入平台提供的缺失字段，保留作者的版本、入口及发布资料。
  public static async completeProject(
    root: string,
    provided: Record<string, unknown>,
  ): Promise<void> {
    const file = resolve(root, 'config/project.ts')
    const source = AssetConfig.parse(file)
    const value = AssetConfig.constant(source, 'config/project.ts', 'project', 'ProjectOptions')
    const current = z.record(z.string(), z.unknown()).parse(value)
    const publication = z.record(z.string(), z.unknown()).default({})
    const publish = publication.parse(current.taptap_publish)
    const incoming = publication.parse(provided.taptap_publish)
    const extra: Record<string, unknown> = {}
    for (const key of ['project_id', 'author'])
      if (provided[key] !== undefined && current[key] === undefined) extra[key] = provided[key]
    const fields = Object.fromEntries(
      Object.entries(incoming).filter(([key]) => publish[key] === undefined),
    )
    if (!Object.keys(extra).length && !Object.keys(fields).length) return
    const declaration = source.statements.find(ts.isVariableStatement)!.declarationList
      .declarations[0]!
    const initializer = declaration.initializer!
    const object = ts.isSatisfiesExpression(initializer) ? initializer.expression : initializer
    if (!ts.isObjectLiteralExpression(object)) throw new Error('config/project.ts 应导出静态对象')
    const release = object.properties.find(
      (p) =>
        ts.isPropertyAssignment(p) &&
        (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) &&
        p.name.text === 'taptap_publish',
    )
    let next = source.text
    const insert = (node: ts.Expression, values: Record<string, unknown>) => {
      const entries = Object.entries(values)
      if (!entries.length) return
      if (!ts.isObjectLiteralExpression(node))
        throw new Error('config/project.ts 的发布参数应为静态对象')
      const offset = node.getStart(source) + 1
      next = next.slice(0, offset) + JSON.stringify(values).slice(1, -1) + ',' + next.slice(offset)
    }
    if (release && ts.isPropertyAssignment(release)) insert(release.initializer, fields)
    else if (Object.keys(fields).length) extra.taptap_publish = fields
    insert(object, extra)
    writeFileSync(
      file,
      await prettier.format(next, {
        parser: 'typescript',
        singleQuote: true,
        semi: false,
        printWidth: 100,
      }),
    )
  }

  // 已有 Git 历史的工程绑定时只抓取远端。读取标准配置，无需切换工作树。
  public static async initialize(root: string, fetched: boolean): Promise<void> {
    const target = this.target(root)
    const directory = resolve(root, 'config')
    if (existsSync(directory) && lstatSync(directory).isSymbolicLink())
      throw new Error('config 必须是游戏内的实际目录')
    mkdirSync(directory, { recursive: true })
    const nodeProject = resolve(root, 'tsconfig.node.json')
    if (existsSync(nodeProject)) {
      const text = readFileSync(nodeProject, 'utf8')
      if (text.includes('"config/assets.ts"'))
        writeFileSync(nodeProject, text.replace('"config/assets.ts"', '"config/*.ts"'))
    }
    const declaration = resolve(directory, 'MakerOptions.d.ts')
    if (!existsSync(declaration))
      writeFileSync(declaration, this.template('MakerOptions.d.ts'), { flag: 'wx' })
    const git = (...args: string[]) =>
      execFileSync('git', ['-C', target, ...args], { windowsHide: true, encoding: 'utf8' })
    const remote = new Set(
      (fetched || existsSync(resolve(root, 'maker.json'))) &&
        existsSync(resolve(target, '.git')) &&
        git('branch', '-r', '--list', 'origin/main').trim()
        ? git('ls-tree', '--name-only', 'origin/main', '--', '.project/')
            .trim()
            .replaceAll('\r', '')
            .split('\n')
        : [],
    )
    for (const name of MakerConfiguration.types.keys()) {
      const file = resolve(directory, name + '.ts')
      const template = this.template(name + '.ts')
      if (existsSync(file)) {
        if (lstatSync(file).isSymbolicLink()) throw new Error('配置文件不能是链接 ' + file)
        if (!fetched || readFileSync(file, 'utf8').replaceAll('\r\n', '\n') !== template) {
          if (name === 'project') {
            const localProject = resolve(target, '.project/project.json')
            if (remote.has('.project/project.json'))
              await this.completeProject(
                root,
                JSON.parse(git('show', 'origin/main:.project/project.json')),
              )
            else if (fetched && existsSync(localProject))
              await this.completeProject(root, JSON.parse(readFileSync(localProject, 'utf8')))
          }
          continue
        }
      }
      const path = '.project/' + name + '.json'
      const local = resolve(target, path)
      let text = template
      if (remote.has(path) || existsSync(local)) {
        const data = JSON.parse(
          remote.has(path) && (fetched || !existsSync(local))
            ? git('show', 'origin/main:' + path)
            : readFileSync(local, 'utf8'),
        )
        delete data.$schema
        if (name === 'resources') {
          if (data.groups === undefined) data.groups = {}
          if (data.preload_groups === undefined) data.preload_groups = ['default']
          delete data.groups.default
        }
        text = await this.source(name, data)
      }
      writeFileSync(file, text)
    }
    for (const name of MakerConfiguration.voices) {
      const file = resolve(root, '.project', name)
      const path = '.project/' + name
      const local = resolve(target, path)
      if ((remote.has(path) || existsSync(local)) && !existsSync(file)) {
        mkdirSync(resolve(root, '.project'), { recursive: true })
        if (remote.has(path))
          writeFileSync(file, git('show', 'origin/main:' + path), { flag: 'wx' })
        else copyFileSync(local, file)
      }
    }
    new MakerConfiguration(root).initialize(target)
  }
}

/**
 * @need implementation: impl-scaffold-complete
 * @need implementation: impl-tsx-ui-json-transpiler
 * @need implementation: impl-maker-workspace-commands
 */
export class MakerInitializer {
  private readonly bind: ReturnType<typeof makerLibrary>['runInit']
  public constructor(bind = makerLibrary().runInit) {
    this.bind = bind
  }

  public async run(selection: string[]): Promise<number> {
    const target = MakerProject.target()
    const config = resolve('maker.json')
    const bound = existsSync(config)
    if (bound) {
      if (lstatSync(config).isSymbolicLink() || selection.length) return 2
      selection = ['--app-id', MakerProject.appId()]
    }
    const reuse = selection.length === 2 && selection[0] === '--app-id'
    const create =
      selection.length === 3 && selection[0] === '--create' && selection[1] === '--name'
    const value = selection.at(-1)?.trim()
    if ((!create && !reuse) || !value || value.startsWith('-')) {
      console.error('首次使用请指定 --app-id ID 或 --create --name 名称')
      return 2
    }
    mkdirSync(target, { recursive: true })
    if (
      readdirSync(target, { recursive: true, withFileTypes: true }).some((file) =>
        file.isSymbolicLink(),
      )
    ) {
      console.error('初始化目录存在链接，拒绝越界写入')
      return 2
    }
    if (bound && existsSync(resolve(target, '.maker-mcp/config.json'))) {
      const id = MakerProject.bindingId()
      if (id !== value) {
        console.error(
          'Maker 工程与 maker.json 的项目 ID 不一致，当前绑定 ' + id + '，maker.json 记录 ' + value,
        )
        return 1
      }
      await MakerProject.initialize(process.cwd(), false)
      console.log('复用已绑定的 Maker 项目 ' + value)
      return 0
    }
    const request = makerLibrary().parseArgs([
      'init',
      '--target-dir',
      target,
      ...selection,
      '--skip-confirm',
    ])
    const appId = await this.bind(request, { json: true, silent: true })
    if (reuse && appId !== value) throw new Error('Maker 返回了不同项目')
    if (!bound) writeFileSync(config, JSON.stringify({ appId }, null, 2) + '\n', { flag: 'wx' })
    await MakerProject.initialize(process.cwd(), true)
    console.log('Maker 已绑定 ' + appId)
    return 0
  }
}
