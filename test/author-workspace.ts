import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'
import {
  mkdirSync,
  mkdtempSync,
  existsSync,
  symlinkSync,
  cpSync,
  realpathSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { dirname, join, posix, relative, resolve, sep } from 'node:path'
import { pathToFileURL } from 'node:url'
import initialization from '../docs/requirements/sources/initialization.json' with { type: 'json' }
import { MakerPackage } from '../src/workspace/MakerPackage.ts'
import { GameConfiguration } from '../src/workspace/GameConfiguration.ts'
import { ProjectScaffolder } from '../src/workspace/ProjectScaffolder.ts'
import { InitCommand } from '../src/application/InitCommand.ts'
import { GitWorkspaceAdapter } from '../src/infrastructure/GitWorkspaceAdapter.ts'
import { archive, manifest } from '../src/maintenance/package-npm.ts'
import { AuthorProject } from '../src/compiler/AuthorProject.ts'
import { StaticResources } from '../src/compiler/StaticResources.ts'
import { TypeScriptToLuaCompiler } from '../src/compiler/TypeScriptToLuaCompiler.ts'

/**
 * @need verification: verification-author-flow
 */
export class AuthorWorkspace {
  /**
   * @need verification: verification-scaffold-complete
   */
  public static readonly templates = [
    ...Object.values(initialization.templates).flat(),
    ...Object.entries(initialization.skills).flatMap(([name, files]) =>
      files.map((file) => posix.join('.agents/skills', name, file)),
    ),
  ].sort()
  public static readonly initialized = [
    ...AuthorWorkspace.templates,
    ...Object.values(initialization.generated).flat(),
  ].sort()
  public static assertDelivery(files: ReadonlyMap<string, string>): void {
    assert.deepEqual([...files.keys()].sort(), AuthorWorkspace.initialized)
    assert.deepEqual(JSON.parse(files.get('package.json')!).scripts, initialization.scripts)
    assert.equal(files.get('.githooks/pre-commit'), initialization.hook)
  }

  public static inventory(root: string, excluded: readonly string[]): string[] {
    const entries: string[] = []
    const directories = ['']
    for (const directory of directories) {
      for (const entry of readdirSync(join(root, directory), { withFileTypes: true })) {
        const file = posix.join(directory, entry.name)
        if (excluded.includes(file)) continue
        if (entry.isDirectory()) {
          directories.push(file)
          entries.push(file + '/')
        } else {
          assert.ok(entry.isFile(), file)
          entries.push(file)
        }
      }
    }
    return entries.sort()
  }

  public static assertTree(
    actual: readonly string[],
    files: readonly string[],
    directories: readonly string[] = [],
    previous: ReadonlySet<string> = new Set(),
  ): void {
    const expected = new Set(files)
    for (const path of [...files, ...directories.map((dir) => dir + '/')]) {
      for (let i = path.indexOf('/'); i >= 0; i = path.indexOf('/', i + 1))
        expected.add(path.slice(0, i + 1))
    }
    assert.deepEqual(actual, [...expected].filter((path) => !previous.has(path)).sort())
  }

  public static assertInitialization(root: string): void {
    AuthorWorkspace.assertTree(
      AuthorWorkspace.inventory(root, ['.git', 'node_modules', 'package-lock.json']),
      AuthorWorkspace.initialized,
      initialization.directories,
    )
    assert.deepEqual(
      JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).scripts,
      initialization.scripts,
    )
    assert.equal(readFileSync(join(root, '.githooks/pre-commit'), 'utf8'), initialization.hook)
  }

  private static readonly outputs = new Map<string, Map<string, string>>()
  private static packed = false
  private constructor() {}
  /**
   * 发布前使用真实的本地归档，让 npm 解析依赖并记录完整性摘要。
   * @need verification: verification-npm-publish
   */
  public static localManifest(): string {
    if (!AuthorWorkspace.packed) {
      execFileSync(process.execPath, ['src/maintenance/package-npm.ts', 'pack'], {
        windowsHide: true,
      })
      AuthorWorkspace.packed = true
    }
    const project = JSON.parse(MakerPackage.gameManifest())
    assert.equal(project.devDependencies['maker-ts'], manifest.version)
    project.devDependencies['maker-ts'] = pathToFileURL(resolve('_build/npm', archive)).href
    return JSON.stringify(project, null, 2) + '\n'
  }

  public static scaffold(root: string): void {
    const previous = process.cwd()
    process.chdir(root)
    try {
      const command = new InitCommand(new ProjectScaffolder(), new GitWorkspaceAdapter(), () => {})
      assert.equal(command.run(), 0)
    } finally {
      process.chdir(previous)
    }
  }
  /**
   * 编译夹具复用工具仓库的 SDK 和开发依赖，独立安装测试使用真实 npm 归档。
   * @need verification: verification-scaffold-complete
   */
  public static create(t: import('node:test').TestContext, prefix: string): string {
    mkdirSync('.tmp', { recursive: true })
    const root = mkdtempSync(resolve('.tmp', prefix))
    const cwd = join(root, 'game')
    mkdirSync(cwd)
    t.after(() => {
      try {
        AuthorWorkspace.assertWorkspace(cwd)
      } finally {
        AuthorWorkspace.outputs.delete(cwd)
        rmSync(root, { recursive: true, force: true })
      }
    })
    const modules = join(root, 'node_modules')
    mkdirSync(modules)
    symlinkSync(resolve('.'), join(modules, 'maker-ts'), 'junction')
    const project: { devDependencies: Record<string, string> } = JSON.parse(
      MakerPackage.gameManifest(),
    )
    for (const name of Object.keys(project.devDependencies)) {
      if (name === 'maker-ts') continue
      const target = join(modules, name)
      mkdirSync(dirname(target), { recursive: true })
      symlinkSync(resolve('node_modules', name), target, 'junction')
    }
    return cwd
  }

  public static sdkConfiguration(root: string): void {
    const config = JSON.parse(GameConfiguration.game)
    config.compilerOptions.types = []
    config.include.push(resolve('src/sdk/index.d.ts').split(sep).join('/'))
    writeFileSync(join(root, 'tsconfig.json'), JSON.stringify(config))
  }

  public static configuration(root: string) {
    cpSync(new URL('../templates/game/.project', import.meta.url), join(root, '.project'), {
      recursive: true,
    })
  }
  public static assertWorkspace(root: string) {
    const expected = AuthorWorkspace.outputs.get(root)
    const directories = [root]
    for (const directory of directories) {
      for (const entry of readdirSync(directory, { withFileTypes: true })) {
        const file = join(directory, entry.name)
        if (directory === root && entry.name === 'node_modules') continue
        if (entry.isDirectory()) {
          if (!AuthorProject.isTemporaryProject(root, file)) directories.push(file)
          continue
        }
        if (!entry.name.toLowerCase().endsWith('.lua')) continue
        const source = realpathSync(file)
        const path = relative(root, file)
        assert.ok(expected && expected.has(source), '独立 Lua 文件 ' + path)
        assert.equal(readFileSync(file, 'utf8'), expected.get(source), 'Lua 内容与来源不符 ' + path)
      }
    }
  }
  public static assertCompiled(
    root: string,
    requireOutputs = true,
    compiler = new TypeScriptToLuaCompiler(),
  ) {
    const config = join(root, 'tsconfig.json')
    const project = new AuthorProject(config)
    const resources = StaticResources.create(project)
    const result = compiler.compile(config, project, resources)
    assert.deepEqual(result.diagnostics, [])
    const expected = new Map<string, string>()
    for (const { path, contents } of result.files) {
      const file = resolve(path)
      expected.set(existsSync(file) ? realpathSync(file) : file, contents)
      if (requireOutputs) assert.equal(readFileSync(file, 'utf8'), contents, file)
    }
    AuthorWorkspace.outputs.set(root, expected)
    AuthorWorkspace.assertWorkspace(root)
  }
  public static close(root: string) {
    try {
      AuthorWorkspace.assertWorkspace(root)
    } finally {
      AuthorWorkspace.outputs.delete(root)
      rmSync(root, { recursive: true, force: true })
    }
  }
}
