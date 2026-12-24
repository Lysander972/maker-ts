import assert from 'node:assert/strict'
import { cpSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import { join, relative, resolve, sep } from 'node:path'
import { AuthorProject } from '../src/compiler/AuthorProject.ts'
import { StaticResources } from '../src/compiler/StaticResources.ts'
import { TypeScriptToLuaCompiler } from '../src/compiler/TypeScriptToLuaCompiler.ts'

/**
 * @need verification: verification-author-flow
 */
export class AuthorWorkspace {
  private static readonly outputs = new Map<string, Map<string, string>>()
  private constructor() {}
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
      assert.ok(expected && expected.has(file), '独立 Lua 文件 ' + path)
      assert.equal(readFileSync(file, 'utf8'), expected.get(file), 'Lua 内容与来源不符 ' + path)
    }
  }
  public static assertCompiled(root: string, requireOutputs = true) {
    const config = join(root, 'tsconfig.json')
    const project = new AuthorProject(config)
    const resources = new StaticResources(project)
    const result = new TypeScriptToLuaCompiler().compile(config, project, resources)
    assert.deepEqual(result.diagnostics, [])
    const expected = new Map<string, string>()
    for (const { path, contents } of result.files) {
      const file = resolve(path)
      expected.set(file, contents)
      if (requireOutputs) assert.equal(readFileSync(file, 'utf8'), expected.get(file), file)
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
