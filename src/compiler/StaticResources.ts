import { existsSync, mkdirSync, readdirSync, writeFileSync, copyFileSync, lstatSync } from 'node:fs'
import { basename, dirname, relative, resolve, sep } from 'node:path'
import type { AuthorProject } from './AuthorProject.ts'

class ResourceError extends Error {
  private readonly path: string
  public constructor(path: string, message: string) {
    super(path + ' ' + message)
    this.path = path
    this.name = 'ResourceError'
  }
  public get location(): string {
    return this.path
  }
}
// @need implementation: impl-author-projection
export class StaticResources {
  public readonly paths: readonly string[]
  private readonly components: Map<string, string> = new Map()
  private readonly directory: string
  private readonly root: string
  /** @throws {ResourceError} 重复注册或资源越界。 */
  public constructor(private readonly project: AuthorProject) {
    this.root = dirname(project.target)
    this.directory = resolve(this.root, 'assets')
    this.paths = this.scan()
    const components: string = resolve(project.root, 'components')
    for (const file of project.inputs(true).sort()) {
      if (project.outside(components, file)) continue
      const name: string = basename(file, '.tsx')
      if (this.components.has(name)) throw new ResourceError(name, '重复的组件名')
      this.components.set(name, project.uiResource(file))
    }
  }
  /** @throws {ResourceError} 拒绝链接资源。 */
  private scan(): string[] {
    if (!existsSync(this.directory)) return []
    if (lstatSync(this.directory).isSymbolicLink())
      throw new ResourceError(this.directory, '资源目录不能是链接')
    const files: string[] = []
    for (const entry of readdirSync(this.directory, { recursive: true, withFileTypes: true })) {
      const path: string = relative(this.directory, resolve(entry.parentPath, entry.name))
        .split(sep)
        .join('/')
      if (entry.isSymbolicLink()) throw new ResourceError(path, '资源不能通过链接越界')
      if (entry.isFile()) {
        if (path.endsWith('.ui.json') && path.startsWith('ui/'))
          throw new ResourceError(path, '页面由 TSX 生成')
        files.push(path)
      }
    }
    return files.sort()
  }
  public synchronize(): void {
    const types: string = resolve(this.root, '.maker/types')
    mkdirSync(types, { recursive: true })
    const lines: string[] = ["declare module 'maker/assets' {", '  export const assets: {']
    for (const path of this.paths) {
      const key: string = JSON.stringify(path)
      lines.push('    readonly ' + key + ': ' + key)
    }
    lines.push('  }', '}')
    for (const name of this.components.keys())
      lines.push(
        'declare function ' + name + '(props: MakerWidgetProps & MakerContainer): MakerUiPage',
      )
    writeFileSync(resolve(types, 'maker-resources.d.ts'), lines.join('\n') + '\n')
    writeFileSync(
      resolve(types, 'maker-registry.json'),
      JSON.stringify(
        { assets: this.paths, components: Object.fromEntries(this.components) },
        null,
        2,
      ) + '\n',
    )
  }
  public registrations(): string {
    if (this.components.size === 0) return ''
    const lines: string[] = ['local ____loader = require("urhox-libs/UI/Core/UILoader")']
    for (const [name, path] of this.components)
      lines.push(
        '____loader.RegisterComponent(' + JSON.stringify(name) + ', ' + JSON.stringify(path) + ')',
      )
    return lines.join('\n') + '\n'
  }
  public copy(): void {
    const config: string = resolve(this.project.target, '.project/resources.json')
    this.verifyTarget(config)
    mkdirSync(dirname(config), { recursive: true })
    writeFileSync(
      config,
      JSON.stringify({ groups: { default: ['**'] }, preload_groups: ['default'] }, null, 2) + '\n',
    )
    for (const path of this.paths) {
      const target: string = resolve(this.project.target, 'assets', path)
      this.verifyTarget(target)
      mkdirSync(dirname(target), { recursive: true })
      copyFileSync(resolve(this.directory, path), target)
    }
  }
  /** @throws {ResourceError} 禁止写入链接目标。 */
  public verifyTarget(file: string): void {
    if (this.project.outside(this.project.target, file)) throw new ResourceError(file, '越界产物')
    let path: string = file
    while (!this.project.outside(this.project.target, path)) {
      if (existsSync(path) && lstatSync(path).isSymbolicLink())
        throw new ResourceError(path, '产物路径不能是链接')
      path = dirname(path)
    }
  }
}
