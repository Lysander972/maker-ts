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
import { join, relative, resolve, sep } from 'node:path'
import { pathToFileURL } from 'node:url'
import { archive, manifest } from '../bin/package-npm.ts'
import { AuthorProject } from '../src/compiler/AuthorProject.ts'
import { StaticResources } from '../src/compiler/StaticResources.ts'
import { TypeScriptToLuaCompiler } from '../src/compiler/TypeScriptToLuaCompiler.ts'

/**
 * @need verification: verification-author-flow
 */
export class AuthorWorkspace {
  private static readonly outputs = new Map<string, Map<string, string>>()
  private static packed = false
  private constructor() {}
  /**
   * 发布前临时指定当前 CLI 归档，安装后恢复项目清单和公开锁文件。
   * @need verification: verification-npm-publish
   */
  public static install(root: string): void {
    if (!AuthorWorkspace.packed) {
      execFileSync(process.execPath, ['bin/package-npm.ts', 'pack'], { windowsHide: true })
      AuthorWorkspace.packed = true
    }
    const path = join(root, 'package-lock.json')
    const original = readFileSync(path, 'utf8')
    const lock = JSON.parse(original)
    const cli = lock.packages['node_modules/maker-ts']
    assert.equal(cli.version, manifest.version)
    assert.deepEqual(cli.dependencies, manifest.dependencies)
    cli.resolved = pathToFileURL(resolve('_build/npm', archive)).href
    const config = join(root, 'package.json')
    const previous = readFileSync(config, 'utf8')
    const project = JSON.parse(previous)
    project.devDependencies['maker-ts'] = cli.resolved
    lock.packages[''].devDependencies['maker-ts'] = cli.resolved
    writeFileSync(config, JSON.stringify(project))
    writeFileSync(path, JSON.stringify(lock))
    try {
      execFileSync(
        process.execPath,
        [
          resolve('node_modules/npm/bin/npm-cli.js'),
          'ci',
          '--include=dev',
          '--no-fund',
          '--no-audit',
          '--registry=https://registry.npmjs.org',
        ],
        { cwd: root, windowsHide: true },
      )
    } finally {
      writeFileSync(path, original)
      writeFileSync(config, previous)
    }
  }
  /**
   * 临时工程共用游戏模板的 npm 开发依赖，检查时从父目录解析游戏插件。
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
    const modules = resolve('templates/game/node_modules')
    if (existsSync(join(modules, '@lilysandros/eslint-plugin-native-methods'))) {
      symlinkSync(modules, join(root, 'node_modules'), 'junction')
    } else {
      for (const file of ['package.json', 'package-lock.json'])
        cpSync(resolve('templates/game', file), join(root, file))
      AuthorWorkspace.install(root)
    }
    return cwd
  }

  public static sdkConfiguration(root: string): void {
    const config = JSON.parse(readFileSync('templates/game/tsconfig.json', 'utf8'))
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
    const independent = new Set<string>()
    for (const entry of readdirSync(root, { recursive: true, withFileTypes: true })) {
      if (
        entry.isDirectory() &&
        AuthorProject.isTemporaryProject(root, join(entry.parentPath, entry.name))
      )
        independent.add(join(entry.parentPath, entry.name))
      if (!entry.name.toLowerCase().endsWith('.lua') || entry.isDirectory()) continue
      const file = join(entry.parentPath, entry.name)
      if ([...independent].some((directory) => file.startsWith(directory + sep))) continue
      const path = relative(root, file)
      if (path.split(sep)[0] === 'node_modules') continue
      const source = realpathSync(file)
      assert.ok(expected && expected.has(source), '独立 Lua 文件 ' + path)
      assert.equal(readFileSync(file, 'utf8'), expected.get(source), 'Lua 内容与来源不符 ' + path)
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
