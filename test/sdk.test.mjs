import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync, mkdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { test } from 'node:test'
import prettier from 'prettier'
import ts from 'typescript'
import { LuaDeclarationAnalyzer } from '../src/sdk/LuaDeclarationAnalyzer.ts'
import { TypeScriptDeclarationSerializer } from '../src/sdk/TypeScriptDeclarationSerializer.ts'
import { ProjectScaffolder } from '../src/workspace/ProjectScaffolder.ts'

// @need verification: verification-sdk-init-maker
const read = (path) => readFileSync(path, 'utf8').replaceAll('\r\n', '\n')
const root = 'workspaces/maker-empty-sdk'
const sources = readdirSync(join(root, '.emmylua'), { recursive: true })
  .filter((p) => p.endsWith('.d.lua'))
  .map((p) => '.emmylua/' + p.replaceAll('\\', '/'))
  .sort()
function literal(node) {
  if (ts.isStringLiteral(node)) return node.text
  if (ts.isNumericLiteral(node)) return Number(node.text)
  if (ts.isArrayLiteralExpression(node)) return node.elements.map(literal)
  assert.ok(ts.isObjectLiteralExpression(node))
  return Object.fromEntries(
    node.properties.map((prop) => {
      assert.ok(ts.isPropertyAssignment(prop) && ts.isIdentifier(prop.name))
      return [prop.name.text, literal(prop.initializer)]
    }),
  )
}
const moduleSource = ts.createSourceFile(
  'maker-facts.ts',
  read('src/sdk/maker-facts.ts'),
  ts.ScriptTarget.Latest,
  true,
)
const facts = literal(moduleSource.statements[1].members[1].initializer)
const declaration = await new TypeScriptDeclarationSerializer().serialize(facts)
const dts = '.maker/types/maker-sdk.d.ts'
const files = await new ProjectScaffolder().create(declaration)

test('facts are a typed static literal matching the complete SDK and lock', () => {
  assert.deepEqual(moduleSource.parseDiagnostics, [])
  assert.equal(moduleSource.statements.length, 2)
  assert.ok(moduleSource.statements[0].importClause.isTypeOnly)
  const statement = moduleSource.statements[1]
  assert.ok(statement.modifiers.some((m) => m.kind === ts.SyntaxKind.ExportKeyword))
  assert.ok(ts.isClassDeclaration(statement))
  assert.equal(statement.name.text, 'MakerFacts')
  assert.equal(statement.members.length, 2)
  const field = statement.members[1]
  assert.ok(ts.isPropertyDeclaration(field))
  assert.ok(field.modifiers.some((m) => m.kind === ts.SyntaxKind.StaticKeyword))
  assert.ok(field.modifiers.some((m) => m.kind === ts.SyntaxKind.ReadonlyKeyword))
  assert.equal(field.name.text, 'data')
  assert.equal(field.type.getText(), 'MakerApiFacts')
  assert.deepEqual(facts, new LuaDeclarationAnalyzer().analyze())
  assert.equal(declaration, read('src/sdk/maker-sdk.d.ts'))
  assert.deepEqual(JSON.parse(read('src/sdk/maker-sdk.lock.json')), {
    sourceVersion: facts.sourceVersion,
    declarationHash: facts.declarationHash,
    generatorVersion: JSON.parse(read('package.json')).version,
  })
})

test('source locations and every declaration, receiver and overload agree with the SDK', () => {
  const locations = []
  const expected = []
  const globals = new Set()
  const classes = new Set()
  const methods = []
  for (const source of sources) {
    const text = read(join(root, source))
    let owner = ''
    let overloads = 0
    for (const [i, raw] of text.split('\n').entries()) {
      const line = raw.trim()
      if (line.startsWith('---@overload ')) overloads++
      const [tag, name] = line.split(' ').filter(Boolean)
      if (
        !['---@class', '---@alias', '---@field', '---@operator', 'function'].includes(tag) &&
        name !== '='
      )
        continue
      locations.push(source + ':' + (i + 1))
      if (tag === '---@class') {
        owner = name
        classes.add(owner)
        expected.push('class ' + name)
      } else if (tag === '---@alias') expected.push('alias ' + name.split('<')[0])
      else if (tag === '---@field') expected.push(owner + ':' + name.replace('?', ''))
      else if (tag === '---@operator') expected.push(owner + ' operator ' + line.slice(13))
      else if (tag === 'function') {
        const path = name.split('(')[0]
        for (let count = 0; count <= overloads; count++) methods.push(path)
        overloads = 0
      } else {
        if (tag.includes('.')) expected.push(tag)
        else globals.add(tag)
        for (let count = 0; count < overloads; count++) expected.push(tag + '()')
        overloads = 0
      }
    }
  }
  assert.equal(sources.length, 292)
  assert.equal(locations.length, 14261)
  assert.deepEqual(
    facts.entries.map((e) => e.source + ':' + e.line),
    locations,
  )
  for (const path of methods) {
    const [receiver, member] = path.split(':')
    if (path.includes('.')) globals.add(path.split('.')[0])
    expected.push(member && !classes.has(receiver) ? receiver + '.' + member : path)
  }
  expected.push(...globals)
  const ast = ts.createSourceFile(dts, files.get(dts), ts.ScriptTarget.Latest, true)
  assert.deepEqual(ast.parseDiagnostics, [])
  const actual = []
  for (const statement of ast.statements) {
    if (ts.isInterfaceDeclaration(statement)) {
      const owner = statement.name.text
      actual.push('class ' + owner)
      for (const line of statement.getText().split('\n'))
        if (line.trim().startsWith('// @operator '))
          actual.push(owner + ' operator ' + line.trim().slice(13))
      for (const member of statement.members)
        actual.push(
          owner + ':' + (ts.isIndexSignatureDeclaration(member) ? '[string]' : member.name.text),
        )
    } else if (ts.isTypeAliasDeclaration(statement)) actual.push('alias ' + statement.name.text)
    else if (ts.isFunctionDeclaration(statement)) actual.push(statement.name.text)
    else {
      assert.ok(ts.isVariableStatement(statement))
      for (const variable of statement.declarationList.declarations) {
        const name = variable.name.text
        actual.push(name)
        const type = ts.isIntersectionTypeNode(variable.type)
          ? variable.type.types.at(-1)
          : variable.type
        if (ts.isTypeLiteralNode(type))
          for (const member of type.members)
            actual.push(
              ts.isCallSignatureDeclaration(member) ? name + '()' : name + '.' + member.name.text,
            )
      }
    }
  }
  assert.deepEqual(actual.sort(), expected.sort())
})

test('virtual project contains exactly the allowed SDK sources, config and formatted declarations', async () => {
  const allowed = [
    'src/sdk/maker-facts.ts',
    'src/sdk/MakerApiFacts.ts',
    'src/sdk/TypeScriptDeclarationSerializer.ts',
  ]
  assert.deepEqual(
    [...files.keys()].sort(),
    [
      dts,
      '.gitmodules',
      '.githooks/pre-commit',
      'package.json',
      'tsconfig.json',
      '.maker/sdk/bin.mjs',
      ...allowed.map((path) => '.maker/sdk/' + path),
    ].sort(),
  )
  for (const source of allowed) assert.equal(files.get('.maker/sdk/' + source), read(source))
  const manifest = JSON.parse(files.get('package.json'))
  const config = JSON.parse(files.get('tsconfig.json'))
  assert.equal(config.compilerOptions.strict, true)
  assert.equal(config.compilerOptions.noUncheckedIndexedAccess, true)
  assert.deepEqual(config.compilerOptions.types, [])
  assert.deepEqual(config.include, ['src/**/*.ts', 'src/**/*.tsx', '.maker/types/**/*.d.ts'])
  for (const [filepath, text] of files) {
    if (!['.ts', '.mjs', '.json'].some((ext) => filepath.endsWith(ext))) continue
    assert.equal(await prettier.check(text, { filepath, ...manifest.prettier }), true, filepath)
    if (!filepath.endsWith('.json'))
      assert.deepEqual(
        ts.createSourceFile(filepath, text, ts.ScriptTarget.Latest, true).parseDiagnostics,
        [],
      )
  }
})

test('zero argument init creates a gitlink, checks game sources and regenerates from the migrated SDK', (t) => {
  mkdirSync('.tmp', { recursive: true })
  const cwd = mkdtempSync(resolve('.tmp/sdk-game-'))
  t.after(() => rmSync(cwd, { recursive: true, force: true }))
  const run = (program, ...args) =>
    execFileSync(program, [...args], { windowsHide: true, cwd, encoding: 'utf8' }).trim()
  run(process.execPath, resolve('bin/maker-tool.mjs'), 'init')
  for (const [path, content] of files) assert.equal(read(join(cwd, path)), content, path)
  assert.deepEqual(
    readdirSync(join(cwd, '.maker/sdk'), { recursive: true, withFileTypes: true })
      .filter((e) => e.isFile())
      .map((e) => join(e.parentPath, e.name))
      .sort(),
    [...files.keys()]
      .filter((path) => path.startsWith('.maker/sdk/'))
      .map((p) => join(cwd, p))
      .sort(),
  )
  assert.equal(run('git', 'config', 'core.hooksPath'), '.githooks')
  const sha = run('git', '-C', 'build-artifacts', 'rev-parse', 'HEAD')
  assert.equal(
    run('git', 'ls-files', '--stage', 'build-artifacts'),
    '160000 ' + sha + ' 0\tbuild-artifacts',
  )
  assert.equal(
    run('git', 'config', '-f', '.gitmodules', 'submodule.build-artifacts.url'),
    '.maker/build-artifacts.bundle',
  )
  mkdirSync(join(cwd, 'src'))
  writeFileSync(
    join(cwd, 'src/main.ts'),
    "import {Vector3, type Node} from 'maker'\nexport function move(n:Node){n.SetPosition(Vector3(1,2,3))}\n",
  )
  run(process.execPath, resolve('node_modules/typescript/bin/tsc'))
  writeFileSync(join(cwd, dts), '')
  run(process.execPath, '--import=tsx', '.maker/sdk/bin.mjs')
  assert.equal(read(join(cwd, dts)), declaration)
  assert.deepEqual(readdirSync(join(cwd, '.maker/sdk')).sort(), ['bin.mjs', 'src'])
})
