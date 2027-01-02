import assert from 'node:assert/strict'
import { Option } from 'static-oop-for-aot'
import { isDeepStrictEqual } from 'node:util'
import type { SdkRange } from '../src/sdk/facade/checkSdkReturn.ts'
import { TypeScriptDeclarationSerializer } from '../src/sdk/TypeScriptDeclarationSerializer.ts'
import { readFileSync, readdirSync } from 'node:fs'
import { basename, relative, resolve } from 'node:path'
import ts from 'typescript'
import type { MakerApiEntry } from '../src/sdk/MakerApiFacts.ts'
import { LuaDeclarationAnalyzer } from '../src/sdk/LuaDeclarationAnalyzer.ts'

interface ReturnCheck {
  location: string
  range: SdkRange
}
interface Gap {
  source: string
  name: string
  signature: string
  output: string
  reason: string
  requiredChecks?: ReturnCheck[]
}
interface DocumentationCoverage {
  total: number
  covered: number
  issues: string[]
}
interface Coverage {
  total: number
  covered: number
  extensions: string[]
  missing: Gap[]
  redundant: string[]
  issues: string[]
}
const root = 'src/sdk/'
const entry = root + 'facade/index.ts'
const rawModule = 'maker/internal'
/**
 * SDK 扩展白名单。类型名后用 . 表示静态成员，# 表示实例成员。
 * @need implementation: impl-sdk-option-boundary
 */
const sdkExtensions: readonly string[] = [
  // 控件树逐帧回调
  'UI.SetUpdateCallback',
  'UI.SetRenderCallback',
  'UI.SetCustomRenderChildrenCallback',
  // 引擎对象、节点和场景共用的操作
  'EngineObject#GetTypeName',
  'FontManager#GetTypeName',
  'LuaFileValue#GetName',
  'Node#CreateChild',
  'Node#GetChild',
  'Node#GetChildren',
  'Node#GetPosition',
  'Node#GetRotation',
  'Node#GetScale',
  'Node#SetPosition',
  'Node#SetRotation',
  'Node#SetScale',
  'Scene#CreateChild',
  'Scene#GetChild',
  'Scene#GetChildren',
  'Scene#GetPosition',
  'Scene#GetRotation',
  'Scene#GetScale',
  'Scene#SetPosition',
  'Scene#SetRotation',
  'Scene#SetScale',
  // 句柄身份
  'EventHandler#equals',
  'JSONArrayValue#equals',
  'JSONObjectValue#equals',
  'LuaFileValue#equals',
  'SceneResolverValue#equals',
  'SDL_Event#equals',
  'View#equals',
  // 具名构造、读取和转换
  'AudioLevel.constant',
  'AudioLevel.samples',
  'BoneDefinition#constructor',
  'CloudTarget.player',
  'CloudTarget.world',
  'CloudValue.array',
  'CloudValue.flag',
  'CloudValue.number',
  'CloudValue.record',
  'CloudValue.text',
  'CloudValue#asArray',
  'CloudValue#asFlag',
  'CloudValue#asNumber',
  'CloudValue#asText',
  'CloudValue#at',
  'CloudValue#field',
  'CloudValue#isNull',
  'CloudValue#keys',
  'JsonCodec.decode',
  'JsonCodec.encode',
  'ScoreValue#read',
  'ScoreValue.number',
  'ScoreValue.record',
  'ScoreValue.text',
  'ComputeShaderValue.Color',
  'ComputeShaderValue.IntVector2',
  'ComputeShaderValue.IntVector3',
  'ComputeShaderValue.Matrix3',
  'ComputeShaderValue.Matrix4',
  'ComputeShaderValue.Variant',
  'ComputeShaderValue.Vector2',
  'ComputeShaderValue.Vector3',
  'ComputeShaderValue.Vector4',
  'ComputeShaderValue.VectorBuffer',
  'ComputeShaderValue.boolean',
  'ComputeShaderValue.number',
  'InstanceShaderValue.Color',
  'InstanceShaderValue.IntVector2',
  'InstanceShaderValue.IntVector3',
  'InstanceShaderValue.Vector2',
  'InstanceShaderValue.Vector3',
  'InstanceShaderValue.Vector4',
  'InstanceShaderValue.boolean',
  'InstanceShaderValue.number',
  // 事件分发和字段转换
  'EventProperties#flag',
  'EventProperties#number',
  'EventProperties#text',
  'Events.SubscribeToEvent',
  'Events.SubscribeToEventFields',
  'VariantFields.GetVoidPtr',
]
const fileName = (file: ts.SourceFile) => relative('.', file.fileName).replaceAll('\\', '/')
const ownerFile = (node: ts.Node) => fileName(node.getSourceFile())
const signature = (node: ts.Node): string => {
  const text = node.getText().trim()
  return text.endsWith(';') ? text.slice(0, -1) : text
}
const options: ts.CompilerOptions = {
  target: ts.ScriptTarget.ES2024,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  strict: true,
  exactOptionalPropertyTypes: true,
  types: [],
  noEmit: true,
  skipLibCheck: true,
}

interface LuaSignature {
  returns: ReturnCheck[]
}

/**
 * 同一成员的重载按声明生成顺序排列。索引从 Lua 注解行取值，跨文件合并的接口保留原始路径。
 * @need implementation: impl-sdk-return-contract
 */
class LuaSignatures {
  private readonly serializer = new TypeScriptDeclarationSerializer()
  private readonly aliases = new Map<string, string>()
  private readonly children = new Map<string, string[]>()
  private readonly fields = new Map<string, MakerApiEntry[]>()
  private readonly native = new Set<string>()

  private index(entries: readonly MakerApiEntry[]): void {
    const parents = new Map<string, string>()
    for (const item of entries) {
      if (item.kind === 'class' && item.declaration.startsWith(item.name + ' : '))
        parents.set(item.name, item.declaration.slice(item.name.length + 3).split(' ')[0]!)
      if (item.kind === 'alias') {
        const text = item.annotations.length
          ? item.annotations.map((x) => this.serializer.annotationType(x)).join('|')
          : item.declaration.slice(item.name.length).trim()
        this.aliases.set(item.name, text)
      }
      if (item.kind === 'function' && item.owner) this.native.add(item.owner)
      if (item.kind === 'field') {
        if (!this.fields.has(item.owner)) this.fields.set(item.owner, [])
        this.fields.get(item.owner)!.push(item)
      }
    }
    for (const [name, parent] of parents) if (parent === 'table') this.native.delete(name)
    for (const name of parents.keys()) {
      let parent = parents.get(name)
      while (parent) {
        if (!this.children.has(parent)) this.children.set(parent, [])
        this.children.get(parent)!.push(name)
        parent = parents.get(parent)
      }
    }
  }

  range(text: string, seen: readonly string[] = []): SdkRange {
    const type = text.trim()
    if (type.startsWith('__union_func__')) return { kind: 'ReturnType' }
    const alternatives = this.serializer.splitTypes(type, '|')
    if (alternatives.length > 1)
      return { kind: 'union', alternatives: alternatives.map((t) => this.range(t, seen)) }
    if (type.endsWith('?'))
      return { kind: 'union', alternatives: [this.range(type.slice(0, -1), seen), { kind: 'nil' }] }
    if (type.endsWith('[]')) return { kind: 'array', element: this.range(type.slice(0, -2), seen) }
    if (type.startsWith('"') || type.startsWith("'"))
      return { kind: 'literal', literal: type.slice(1, -1) }
    if (type === 'true' || type === 'false') return { kind: 'literal', literal: type === 'true' }
    if (type.startsWith('fun(')) return { kind: 'function' }
    if (type.startsWith('table<')) {
      const [key, value] = this.serializer.splitTypes(type.slice(6, -1), ',')
      assert.ok(key && value, type)
      return {
        kind: 'table',
        dictionary: { key: this.range(key, seen), value: this.range(value, seen) },
      }
    }
    if (type.startsWith('{')) {
      const fields: Record<string, SdkRange> = {}
      for (const part of this.serializer.splitTypes(type.slice(1, -1), ',')) {
        const colon = part.indexOf(':')
        fields[part.slice(0, colon).trim()] = this.range(part.slice(colon + 1), seen)
      }
      return { kind: 'table', fields }
    }
    if (
      ['nil', 'any', 'string', 'integer', 'number', 'boolean', 'table', 'function'].includes(type)
    )
      return { kind: type }
    const alias = this.aliases.get(type)
    if (alias) return this.range(alias, seen)
    const classes = [type, ...(this.children.get(type) || [])]
    const members = this.fields.get(type)
    if (!members || seen.includes(type) || this.native.has(type)) return { kind: type, classes }
    const fields: Record<string, SdkRange> = {}
    for (const field of members) {
      if (field.name === '[string]') continue
      const value = this.serializer.annotationType(field.declaration.slice(field.name.length))
      if (value.startsWith('fun(')) continue
      fields[field.name.replace('?', '')] = this.range(
        field.name.endsWith('?') ? value + '?' : value,
        [...seen, type],
      )
    }
    return { kind: type, classes, fields }
  }

  private readonly signatures = new Map<string, LuaSignature[]>()
  constructor(original: readonly MakerApiEntry[], read: (path: string) => string) {
    const entries = this.serializer.effective(original)
    this.index(entries)
    const classes = new Set(
      entries.filter((item) => item.kind === 'class').map((item) => item.name),
    )
    const files = new Map<string, string[]>()
    for (const item of entries) {
      if (!['function', 'field', 'value'].includes(item.kind)) continue
      if (!files.has(item.source))
        files.set(
          item.source,
          read(item.source)
            .split('\n')
            .map((line) => line.trim()),
        )
      const instance = item.invocation === 'instance'
      const key = item.owner
        ? item.owner + (instance && classes.has(item.owner) ? '.' : '::') + item.name
        : item.name
      const method = item.owner ? item.owner + (instance ? ':' : '.') + item.name : item.name
      const add = (name: string, lines: number[]) => {
        if (!this.signatures.has(name)) this.signatures.set(name, [])
        const returns: ReturnCheck[] = []
        for (const line of lines) {
          const annotation = files.get(item.source)![line - 1]!
          const text =
            item.kind === 'field'
              ? item.declaration.slice(item.name.length).trim()
              : annotation.slice(annotation.indexOf(' ') + 1)
          for (const part of this.serializer.returnTypes(text)) {
            const range = this.range(part)
            returns.push({
              location: method + ' ' + item.source + ':' + line + ' #' + (returns.length + 1),
              range,
            })
          }
        }
        this.signatures.get(name)!.push({ returns })
      }
      if (item.kind === 'field') {
        const type = item.declaration.slice(item.name.length).trim()
        if (
          !item.name.endsWith('?') &&
          (type.startsWith('fun(') || type.startsWith('__union_func__'))
        )
          add(key, [item.line])
        continue
      }
      const source = files.get(item.source)!
      let at = item.line - 1
      const returns: number[] = []
      const overloads: number[] = []
      for (const annotation of item.annotations.toReversed()) {
        if (!annotation.startsWith('@return ') && !annotation.startsWith('@overload ')) continue
        at = source.lastIndexOf('---' + annotation, at - 1)
        assert.ok(at >= 0, item.source + ':' + item.line + ' ' + annotation)
        if (annotation.startsWith('@return ')) returns.unshift(at + 1)
        else overloads.unshift(at + 1)
      }
      for (const line of overloads) add(item.kind === 'value' ? key + '()' : key, [line])
      if (item.kind === 'function' && this.serializer.hasPrimary(item)) add(key, returns)
    }
  }

  take(key: string): LuaSignature {
    const origin = this.signatures.get(key)?.shift()
    assert.ok(origin, '找不到 Lua 声明 ' + key)
    return origin
  }
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class SdkArchitecture {
  private readonly checker: ts.TypeChecker
  private readonly declarations = new Map<ts.Node, Gap>()
  private readonly used = new Set<ts.Node>()
  private readonly visited = new Set<ts.Node>()
  private readonly issues = new Set<string>()
  private readonly publicTypes = new Set<ts.Type>()
  private readonly failures = new Set<ts.Node>()
  private constructor(
    private readonly program: ts.Program,
    private readonly origins: LuaSignatures,
  ) {
    this.checker = program.getTypeChecker()
  }

  static sample(
    api: string,
    implementation: string,
    lua: string,
    extensions: readonly string[] = [],
  ): Coverage {
    return SdkArchitecture.sampleSources(
      api,
      implementation,
      new Map([['.emmylua/Texture.d.lua', lua]]),
      extensions,
    )
  }
  static sampleSources(
    api: string,
    implementation: string,
    sources: ReadonlyMap<string, string>,
    extensions: readonly string[] = [],
  ): Coverage {
    const file = root + 'api/Texture.d.ts'
    const host = ts.createCompilerHost(options)
    const read = host.readFile
    host.readFile = (name) =>
      resolve(name) === resolve(file)
        ? api
        : resolve(name) === resolve(entry)
          ? implementation
          : read(name)
    return SdkArchitecture.check(
      [file, entry],
      host,
      new LuaSignatures(
        [...sources].flatMap(([file, text]) => LuaDeclarationAnalyzer.parse(file, text)),
        (path) => sources.get(path)!,
      ),
      extensions,
    )
  }

  static check(
    files: string[],
    host: ts.CompilerHost,
    origins: LuaSignatures,
    extensions: readonly string[],
  ): Coverage {
    return new SdkArchitecture(ts.createProgram(files, options, host), origins).report(extensions)
  }

  /**
   * 按声明逐一读取，避免同名符号的其他重载或合并声明提供说明。
   * @need implementation: impl-sdk-jsdoc
   */
  static documentation(files: readonly ts.SourceFile[]): DocumentationCoverage {
    let total = 0
    const issues: string[] = []
    const visit = (node: ts.Node): void => {
      if (
        ts.canHaveModifiers(node) &&
        ts
          .getModifiers(node)
          ?.some(
            (m) =>
              m.kind === ts.SyntaxKind.PrivateKeyword || m.kind === ts.SyntaxKind.ProtectedKeyword,
          )
      )
        return
      if (
        ts.isModuleDeclaration(node) ||
        ts.isEnumDeclaration(node) ||
        ts.isEnumMember(node) ||
        ts.isCallSignatureDeclaration(node) ||
        ts.isConstructSignatureDeclaration(node) ||
        ts.isIndexSignatureDeclaration(node) ||
        ts.isVariableStatement(node) ||
        ts.isFunctionDeclaration(node) ||
        ts.isClassDeclaration(node) ||
        ts.isInterfaceDeclaration(node) ||
        ts.isTypeAliasDeclaration(node) ||
        ts.isMethodDeclaration(node) ||
        ts.isMethodSignature(node) ||
        ts.isPropertyDeclaration(node) ||
        ts.isPropertySignature(node) ||
        ts.isAccessor(node) ||
        ts.isConstructorDeclaration(node)
      ) {
        total += 1
        const documented = ts
          .getJSDocCommentsAndTags(node)
          .some(
            (doc) =>
              ts.isJSDoc(doc) &&
              doc.parent === node &&
              ts.getTextOfJSDocComment(doc.comment)?.trim(),
          )
        if (!documented) {
          const file = node.getSourceFile()
          const line = file.getLineAndCharacterOfPosition(node.getStart()).line + 1
          const label = ts.isVariableStatement(node)
            ? node.declarationList.declarations[0]!.name.getText()
            : ts.isConstructorDeclaration(node)
              ? 'constructor'
              : node.name
                ? node.name.getText()
                : ts.SyntaxKind[node.kind]
          issues.push(fileName(file) + ':' + line + ' ' + label + ' 缺少 JSDoc 说明')
        }
      }
      ts.forEachChild(node, visit)
    }
    for (const file of files) visit(file)
    return { total, covered: total - issues.length, issues }
  }

  /**
   * @need implementation: impl-sdk-typed-facade
   */
  static topLevelIssues(file: ts.SourceFile): string[] {
    const issues: string[] = []
    const visit = (node: ts.Node): void => {
      if (ts.isModuleDeclaration(node)) {
        if (node.body) visit(node.body)
        return
      }
      if (ts.isModuleBlock(node) || ts.isSourceFile(node)) {
        ts.forEachChild(node, visit)
        return
      }
      if (ts.isFunctionDeclaration(node) || ts.isVariableStatement(node)) {
        // 源文件中仅声明的外部运行时绑定不产生实现，发布声明的所有值仍逐项检查。
        if (
          !file.isDeclarationFile &&
          node.modifiers?.some((m) => m.kind === ts.SyntaxKind.DeclareKeyword)
        )
          return
        const line = file.getLineAndCharacterOfPosition(node.getStart()).line + 1
        const label = ts.isVariableStatement(node)
          ? node.declarationList.declarations[0]!.name.getText()
          : node.name!.getText()
        issues.push(fileName(file) + ':' + line + ' 顶层入口必须归入类型 ' + label)
      }
    }
    visit(file)
    return issues
  }

  static inspect(entries: readonly MakerApiEntry[], sources: ReadonlyMap<string, string>) {
    const api = readdirSync(root + 'api')
      .filter((name) => name.endsWith('.d.ts'))
      .sort()
      .map((name) => root + 'api/' + name)
    const audit = SdkArchitecture.check(
      [...api, root + 'raw.d.ts', root + 'maker-ui.d.ts', entry],
      ts.createCompilerHost(options),
      new LuaSignatures(entries, (path) => sources.get(path.slice(9))!),
      sdkExtensions,
    )
    const config = ts.getParsedCommandLineOfConfigFile(
      resolve(root + 'tsconfig.json'),
      {},
      {
        ...ts.sys,
        onUnRecoverableConfigFileDiagnostic(problem) {
          assert.fail(ts.flattenDiagnosticMessageText(problem.messageText, ' '))
        },
      },
    )!
    const declarations = ts.createProgram(config.fileNames, config.options)
    for (const diagnostic of ts.getPreEmitDiagnostics(declarations))
      audit.issues.push(ts.formatDiagnostic(diagnostic, ts.createCompilerHost(config.options)))
    for (const file of declarations.getSourceFiles())
      if (fileName(file).startsWith(root + 'facade/'))
        audit.issues.push(...SdkArchitecture.topLevelIssues(file))
    const emitted = new Set<string>()
    const generated: ts.SourceFile[] = []
    declarations.emit(
      undefined,
      (file, text) => {
        emitted.add(resolve(file))
        generated.push(ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true))
        if (!ts.sys.fileExists(file) || SdkSource.read(file) !== text.replaceAll('\r\n', '\n'))
          audit.issues.push('公开声明过期 ' + relative('.', file))
      },
      undefined,
      true,
    )
    const index = readFileSync(root + 'raw.d.ts', 'utf8')
    for (const file of api) {
      if (!index.includes('./' + file.slice(root.length) + '"'))
        audit.issues.push('src/sdk/raw.d.ts 缺少 ' + file)
    }
    const manifest = JSON.parse(readFileSync('package.json', 'utf8'))
    if (
      manifest.type !== 'module' ||
      manifest.types !== './src/sdk/index.d.ts' ||
      manifest.exports['.'].types !== manifest.types
    )
      audit.issues.push('package.json 需要通过 src/sdk/index.d.ts 导出 ESM')
    const publicProgram = ts.createProgram([root + 'index.d.ts'], options)
    const indexFile = publicProgram.getSourceFile(root + 'index.d.ts')!
    const publicChecker = publicProgram.getTypeChecker()
    const surface = new SdkArchitecture(publicProgram, new LuaSignatures([], () => ''))
    for (const problem of publicProgram.getSemanticDiagnostics())
      audit.issues.push(ts.flattenDiagnosticMessageText(problem.messageText, ' '))
    const module = publicChecker.getSymbolAtLocation(indexFile)
    const facade = publicProgram.getSourceFile(root + 'public/index.d.ts')
    if (!facade || !module) audit.issues.push('src/sdk/index.d.ts 缺少 src/sdk/public/index.d.ts')
    else {
      for (const item of publicChecker.getExportsOfModule(module)) {
        const target = surface.unalias(item)
        if (target.flags & ts.SymbolFlags.Value && !(target.flags & ts.SymbolFlags.Class))
          audit.issues.push(item.name + ' 公开值必须由类提供')
        if (
          target.flags & ts.SymbolFlags.TypeAlias &&
          publicChecker.getDeclaredTypeOfSymbol(target).isClass()
        )
          audit.issues.push(item.name + ' 不得为实现类另设别名')
        if (target.flags & ts.SymbolFlags.Type)
          surface.checkType(publicChecker.getDeclaredTypeOfSymbol(target), item.name)
        if (target.flags & ts.SymbolFlags.Value)
          surface.checkType(publicChecker.getTypeOfSymbolAtLocation(target, indexFile), item.name)
      }
      audit.issues.push(...surface.issues)
      const symbol = publicChecker.getSymbolAtLocation(facade)
      if (symbol) {
        const exports = new Map(
          publicChecker.getExportsOfModule(module).map((item) => [item.name, item]),
        )
        for (const item of publicChecker.getExportsOfModule(symbol)) {
          const published = exports.get(item.name)
          if (
            !published ||
            publicChecker.getExportSymbolOfSymbol(item) !==
              publicChecker.getExportSymbolOfSymbol(published)
          )
            audit.issues.push('src/sdk/index.d.ts 未导出 ' + item.name)
        }
      }
    }
    for (const source of publicProgram.getSourceFiles()) {
      const path = fileName(source)
      if (path.startsWith(root + 'api/') || path === root + 'raw.d.ts')
        audit.issues.push('公开入口加载了原始声明 ' + path)
    }
    const uiFiles: ts.SourceFile[] = []
    for (const directory of ['public', 'ui']) {
      const folder = root + directory
      for (const file of readdirSync(folder, { recursive: true, encoding: 'utf8' })) {
        if (!file.endsWith('.d.ts')) continue
        const path = folder + '/' + file.replaceAll('\\', '/')
        if (directory === 'public') {
          if (!emitted.has(resolve(path))) audit.issues.push('公开声明没有对应的 tsc 输出 ' + path)
        } else {
          const source = publicProgram.getSourceFile(path)
          if (source) uiFiles.push(source)
          else audit.issues.push('UI 入口没有引用 ' + path)
        }
      }
    }
    const ui = publicProgram.getSourceFile(root + 'maker-ui.d.ts')
    if (ui) uiFiles.push(ui)
    else audit.issues.push('SDK 入口没有引用 maker-ui.d.ts')
    for (const file of [...generated, ...uiFiles])
      audit.issues.push(...SdkArchitecture.topLevelIssues(file))
    const documentation = {
      facade: SdkArchitecture.documentation(generated),
      ui: SdkArchitecture.documentation(uiFiles),
    }
    for (const [name, result] of Object.entries(documentation)) {
      if (result.total === 0) audit.issues.push(name + ' 没有检查到声明')
      audit.issues.push(...result.issues)
    }
    return { ...audit, documentation }
  }

  private extensionKey(member: ts.ClassElement, binding: ts.Symbol): Option<string> {
    const flags = ts.getCombinedModifierFlags(member)
    if (
      flags & (ts.ModifierFlags.Private | ts.ModifierFlags.Protected) ||
      ts.getJSDocTags(member).some((tag) => tag.tagName.text === 'internal') ||
      this.mapped.has(member) ||
      ((ts.isMethodDeclaration(member) || ts.isConstructorDeclaration(member)) && !member.body)
    )
      return Option.None()
    // 父类视图由继承图按原始类型、成员遮蔽和公开返回类型逐一核验。
    if (
      ts.isGetAccessor(member) &&
      member.name.getText() === 'base' &&
      !(flags & ts.ModifierFlags.Static)
    ) {
      const type = this.checker.getDeclaredTypeOfSymbol(this.unalias(binding))
      const native = type.getProperty('native')
      if (native && this.checker.getTypeOfSymbolAtLocation(native, member).getBaseTypes()?.length)
        return Option.None()
    }
    if (!member.name && !ts.isConstructorDeclaration(member)) return Option.None()
    const name = ts.isConstructorDeclaration(member) ? 'constructor' : member.name!.getText()
    const kind = ts.isGetAccessor(member) ? 'get ' : ts.isSetAccessor(member) ? 'set ' : ''
    return Option.Some(binding.name + (flags & ts.ModifierFlags.Static ? '.' : '#') + kind + name)
  }

  private report(allowlist: readonly string[]): Coverage {
    for (const source of this.program.getSourceFiles()) {
      if (fileName(source).startsWith(root + 'api/')) this.collect(source)
    }
    for (const problem of ts.getPreEmitDiagnostics(this.program)) {
      const message = ts.flattenDiagnosticMessageText(problem.messageText, ' ')
      this.issues.add((problem.file ? fileName(problem.file) + ' ' : '') + message)
    }
    const file = this.program.getSourceFile(entry)
    const symbol = file && this.checker.getSymbolAtLocation(file)
    const bindings = symbol ? this.checker.getExportsOfModule(symbol) : []
    if (!bindings.length) this.issues.add(entry + ' 没有公开导出')
    const exported = new Map<ts.Symbol, string>()
    const extensions = new Set<string>()
    const registered = new Set<string>()
    for (const key of allowlist) {
      if (registered.has(key)) this.issues.add('重复登记的 SDK 扩展 ' + key)
      registered.add(key)
    }
    for (const binding of bindings) {
      const target = this.unalias(binding)
      if (exported.has(target))
        this.issues.add('冗余导出 ' + exported.get(target) + ' ' + binding.name)
      exported.set(target, binding.name)
      for (const declaration of target.declarations || []) {
        if (
          !ownerFile(declaration).startsWith(root + 'facade/') ||
          declaration.getSourceFile().isDeclarationFile
        ) {
          this.issues.add(binding.name + ' 直接导出了 ' + ownerFile(declaration))
          continue
        }
        if (target.flags & ts.SymbolFlags.Type)
          this.checkType(this.checker.getDeclaredTypeOfSymbol(target), binding.name)
        if (target.flags & ts.SymbolFlags.Value) {
          this.checkType(this.checker.getTypeOfSymbolAtLocation(target, declaration), binding.name)
          this.trace(declaration)
          if (ts.isClassDeclaration(declaration)) {
            for (const member of declaration.members) {
              const extension = this.extensionKey(member, binding)
              if (extension.isNone()) continue
              const key = extension.value
              extensions.add(key)
              if (!registered.has(key))
                this.issues.add('未登记的 SDK 扩展 ' + key + ' ' + ownerFile(member))
            }
          }
        }
      }
    }
    for (const key of registered)
      if (!extensions.has(key)) this.issues.add('失效的 SDK 扩展 ' + key)
    const missing: Gap[] = []
    for (const [node, gap] of this.declarations)
      if (this.failures.has(node) || !this.used.has(node)) missing.push(gap)
    return {
      total: this.declarations.size,
      covered: this.declarations.size - missing.length,
      extensions: [...extensions].sort(),
      missing,
      redundant: [...this.issues].filter((issue) => issue.startsWith('冗余')),
      issues: [...this.issues],
    }
  }

  private collect(file: ts.SourceFile): void {
    const path = fileName(file)
    const name = basename(path, '.d.ts')
    const add = (node: ts.Node, key: string): void => {
      const line = file.getLineAndCharacterOfPosition(node.getStart()).line + 1
      const requiredChecks = this.requiredChecks(node, key)
      this.declarations.set(node, {
        ...(requiredChecks.length ? { requiredChecks } : {}),
        source: path + ':' + line,
        name: key,
        signature: ts.isInterfaceDeclaration(node)
          ? 'interface ' + key
          : ts.isVariableDeclaration(node)
            ? 'const ' + key
            : signature(node),
        output: root + 'facade/' + name + '.ts',
        reason: requiredChecks.length
          ? '缺少调用及返回值范围检查 checkSdkReturn'
          : '公开导出未引用该声明或调用该重载',
      })
    }
    const members = (
      owner: string,
      items: ts.NodeArray<ts.TypeElement>,
      separator: string,
    ): void => {
      for (const item of items) {
        if (ts.isCallSignatureDeclaration(item)) add(item, owner + '()')
        else if (ts.isIndexSignatureDeclaration(item)) add(item, owner + '[key]')
        else {
          assert.ok(item.name)
          add(item, owner + separator + item.name.getText().replaceAll("'", ''))
        }
      }
    }
    for (const statement of file.statements) {
      assert.ok(
        ts.isModuleDeclaration(statement) && statement.body && ts.isModuleBlock(statement.body),
      )
      if (statement.name.text !== rawModule) this.issues.add(path + ' 原始声明模块名不正确')
      for (const item of statement.body.statements) {
        if (ts.isInterfaceDeclaration(item)) {
          add(item, item.name.text)
          members(item.name.text, item.members, '.')
        } else if (ts.isTypeAliasDeclaration(item) || ts.isFunctionDeclaration(item))
          add(item, item.name!.text)
        else {
          assert.ok(ts.isVariableStatement(item), signature(item))
          for (const variable of item.declarationList.declarations) {
            const key = variable.name.getText()
            add(variable, key)
            let type = variable.type!
            if (ts.isUnionTypeNode(type)) {
              const signature = type.types.find(ts.isParenthesizedTypeNode)
              if (signature) type = signature.type
            }
            for (const part of ts.isIntersectionTypeNode(type) ? type.types : [type])
              if (ts.isTypeLiteralNode(part)) members(key, part.members, '::')
          }
        }
      }
    }
  }

  private requiredChecks(node: ts.Node, key: string): ReturnCheck[] {
    if (
      !ts.isFunctionDeclaration(node) &&
      !ts.isMethodSignature(node) &&
      !ts.isCallSignatureDeclaration(node)
    )
      return []
    const { returns } = this.origins.take(key)
    const result = node.type!
    const multi = ts.isTypeReferenceNode(result) && result.typeName.getText() === 'LuaMultiReturn'
    const tuple = multi ? result.typeArguments![0] : undefined
    const count =
      tuple && ts.isTupleTypeNode(tuple)
        ? tuple.elements.length
        : result.kind === ts.SyntaxKind.VoidKeyword
          ? 0
          : 1
    assert.equal(returns.length, count, key + ' 返回位置与原文不一致')
    return returns
  }

  private accessMode(access: ts.Node): string {
    return ts.isBinaryExpression(access.parent) &&
      access.parent.left === access &&
      access.parent.operatorToken.kind === ts.SyntaxKind.EqualsToken
      ? 'write'
      : 'read'
  }
  private readonly implementations = new Map<ts.Node, Map<string, ts.Node>>()
  private readonly mapped = new Set<ts.Node>()
  private mapMember(use: ts.Node): void {
    const member = ts.findAncestor(
      use,
      (n) => ts.isClassElement(n) && ts.isClassDeclaration(n.parent),
    )
    if (member) this.mapped.add(member)
  }
  private register(declaration: ts.Node, use: ts.Node, operation = 'call'): void {
    this.mapMember(use)
    const gap = this.declarations.get(declaration)!
    const owner = ts.findAncestor(
      use,
      (n) =>
        (ts.isPropertyAssignment(n) &&
          (ts.isArrowFunction(n.initializer) || ts.isFunctionExpression(n.initializer))) ||
        ts.isConstructorDeclaration(n) ||
        ts.isMethodDeclaration(n) ||
        ts.isFunctionDeclaration(n) ||
        ts.isAccessor(n) ||
        ts.isPropertyDeclaration(n) ||
        (ts.isVariableDeclaration(n) && ts.isSourceFile(n.parent.parent.parent)),
    )
    assert.ok(owner, gap.name + ' 缺少封装位置')
    let operations = this.implementations.get(declaration)
    if (!operations) {
      operations = new Map()
      this.implementations.set(declaration, operations)
    }
    const previous = operations.get(operation)
    if (!previous) {
      operations.set(operation, owner)
      return
    }
    if (previous === owner) return
    const location = (node: ts.Node) => {
      const { line, character } = node
        .getSourceFile()
        .getLineAndCharacterOfPosition(node.getStart())
      return ownerFile(node) + ':' + (line + 1) + ':' + (character + 1)
    }
    this.issues.add(
      '冗余封装 ' +
        gap.name +
        ' ' +
        gap.source +
        ' ' +
        operation +
        ' ' +
        location(previous) +
        ' ' +
        location(owner),
    )
  }

  private checkCall(call: ts.Expression, declaration: ts.Node, gap: Gap): void {
    const dispatch = gap.requiredChecks?.some((check) => check.range.kind === 'ReturnType')
    const input = dispatch && ts.isCallExpression(call) && call.arguments[0]
    const key = input && this.checker.getTypeAtLocation(input)
    this.register(declaration, call, key && key.isStringLiteral() ? 'call ' + key.value : 'call')
    const binding = call.parent
    const missing = gap.requiredChecks?.filter((check, index) => {
      if (check.range.kind === 'ReturnType') {
        const type = this.checker.getTypeAtLocation(call)
        if (type.flags & (ts.TypeFlags.Any | ts.TypeFlags.Unknown) || type.isUnion()) return true
        const range = this.origins.range(this.checker.typeToString(type).replace('readonly ', ''))
        check = { location: check.location, range }
      }
      if (ts.isVariableDeclaration(binding) && ts.isArrayBindingPattern(binding.name)) {
        const slot = binding.name.elements[index]
        return (
          !slot ||
          !ts.isBindingElement(slot) ||
          !ts.isIdentifier(slot.name) ||
          !!slot.initializer ||
          !this.checkedLocal(slot.name, check)
        )
      }
      // LuaMultiReturn 必须逐槽解构。仅含 nil 时也不能把整个返回元组当作该值。
      if (gap.requiredChecks!.length > 1 || check.range.kind === 'nil') return true
      if (ts.isVariableDeclaration(binding) && ts.isIdentifier(binding.name))
        return !this.checkedLocal(binding.name, check)
      return !this.checked(call, check)
    })
    if (!missing?.length) {
      if (ts.isCallExpression(call) && ts.isMethodSignature(declaration) && dispatch)
        this.markDispatch(call, declaration)
      this.used.add(declaration)
      return
    }
    const source = call.getSourceFile()
    const line = source.getLineAndCharacterOfPosition(call.getStart()).line + 1
    const reason = '缺少真实返回值检查 checkSdkReturn：' + JSON.stringify(missing)
    gap.reason = reason
    this.failures.add(declaration)
    this.issues.add(ownerFile(call) + ':' + line + ' ' + gap.name + ' ' + reason)
  }

  // 第一层把按类型名分派的重载写成 Extract<联合函数, ...>。
  // 只标记本次调用实际选择的函数类型，保留其余分支的缺口。
  private markDispatch(call: ts.CallExpression, declaration: ts.MethodSignature): void {
    const key = call.arguments[0]
    if (!key) return
    const input = this.checker.getTypeAtLocation(key)
    if (!input.isStringLiteral()) return
    const result = this.checker.getTypeAtLocation(call)
    for (const parameter of declaration.typeParameters || []) {
      const constraint = parameter.constraint
      if (
        !constraint ||
        !ts.isTypeReferenceNode(constraint) ||
        constraint.typeName.getText() !== 'Extract'
      )
        continue
      const source = constraint.typeArguments![0]!
      const group = this.checker.getTypeFromTypeNode(source)
      if (!group.isUnion()) continue
      for (const branch of group.types) {
        const signature = branch.getCallSignatures()[0]
        const first = signature?.parameters[0]
        if (!first || !signature || signature.getReturnType() !== result) continue
        const literal = this.checker.getTypeOfSymbolAtLocation(first, key)
        if (literal.isStringLiteral() && literal.value === input.value) this.markType(branch)
      }
    }
  }

  private checkedLocal(name: ts.Identifier, check: ReturnCheck): boolean {
    const declaration = name.parent
    const variable = ts.isBindingElement(declaration) ? declaration.parent.parent : declaration
    if (
      !ts.isVariableDeclaration(variable) ||
      !ts.isVariableDeclarationList(variable.parent) ||
      !(variable.parent.flags & ts.NodeFlags.Const)
    )
      return false
    const symbol = this.checker.getSymbolAtLocation(name)
    let found = false
    let valid = true
    const visit = (node: ts.Node): void => {
      if (
        ts.isIdentifier(node) &&
        node !== name &&
        node.text === name.text &&
        this.checker.getSymbolAtLocation(node) === symbol
      ) {
        found = true
        if (!this.checked(node, check)) valid = false
      }
      ts.forEachChild(node, visit)
    }
    visit(variable.parent.parent.parent)
    return found && valid
  }

  private checked(value: ts.Expression, check: ReturnCheck): boolean {
    while (ts.isParenthesizedExpression(value.parent)) value = value.parent
    const parent = value.parent
    if (!ts.isCallExpression(parent) || parent.arguments[0] !== value || parent.questionDotToken)
      return false
    const origin = parent.arguments[1]
    if (!origin || !ts.isStringLiteralLike(origin) || origin.text !== check.location) return false
    const expected = parent.arguments[2]
    if (!expected || !isDeepStrictEqual(this.rangeLiteral(expected), check.range)) return false
    const declaration = this.checker.getResolvedSignature(parent)?.declaration
    return (
      !!declaration &&
      ts.isMethodDeclaration(declaration) &&
      ts.isClassDeclaration(declaration.parent) &&
      declaration.parent.name?.text === 'SdkReturn' &&
      declaration.name.getText() === 'check' &&
      ownerFile(declaration) === root + 'facade/checkSdkReturn.ts'
    )
  }

  private rangeLiteral(value: ts.Expression): unknown {
    if (ts.isStringLiteralLike(value)) return value.text
    if (ts.isNumericLiteral(value)) return Number(value.text)
    if (value.kind === ts.SyntaxKind.TrueKeyword || value.kind === ts.SyntaxKind.FalseKeyword)
      return value.kind === ts.SyntaxKind.TrueKeyword
    if (ts.isArrayLiteralExpression(value))
      return value.elements.map((element) => this.rangeLiteral(element))
    if (!ts.isObjectLiteralExpression(value)) return undefined
    const fields: Record<string, unknown> = {}
    for (const field of value.properties) {
      if (
        !ts.isPropertyAssignment(field) ||
        !(ts.isIdentifier(field.name) || ts.isStringLiteral(field.name))
      )
        return undefined
      fields[field.name.text] = this.rangeLiteral(field.initializer)
    }
    return fields
  }

  private unalias(symbol: ts.Symbol): ts.Symbol {
    return symbol.flags & ts.SymbolFlags.Alias ? this.checker.getAliasedSymbol(symbol) : symbol
  }

  private trace(node: ts.Node): void {
    if (this.visited.has(node)) return
    this.visited.add(node)
    if (ts.isTypeNode(node) || ts.isImportDeclaration(node)) return
    if (
      (ts.isVariableDeclaration(node) || ts.isPropertyDeclaration(node)) &&
      node.type &&
      ts.isMappedTypeNode(node.type) &&
      node.type.typeParameter.constraint
    )
      this.markSignature(node.type.typeParameter.constraint)
    if (ts.isSatisfiesExpression(node)) {
      const source = this.checker.getTypeAtLocation(node.expression)
      const target = this.checker.getTypeFromTypeNode(node.type)
      if (
        !(source.flags & (ts.TypeFlags.Any | ts.TypeFlags.Unknown)) &&
        this.checker.isTypeAssignableTo(source, target)
      )
        this.markSignature(node.type)
    }
    if (ts.isClassDeclaration(node)) {
      for (const member of node.members)
        if (
          !(
            ts.getCombinedModifierFlags(member) &
            (ts.ModifierFlags.Private | ts.ModifierFlags.Protected)
          )
        )
          this.trace(member)
      return
    }
    if (ts.isCallExpression(node) || ts.isNewExpression(node)) {
      const call = this.checker.getResolvedSignature(node)
      const signature =
        call &&
        ts.isCallExpression(node) &&
        call.declaration &&
        this.declarations.has(call.declaration)
          ? this.resolveCall(node, call)
          : call?.declaration
      if (signature) {
        const gap = this.declarations.get(signature)
        if (gap) {
          this.markSignature(signature)
          this.checkCall(node, signature, gap)
        }
        if (ownerFile(signature).startsWith(root + 'facade/')) this.trace(signature)
        this.markType(this.checker.getTypeAtLocation(node))
      }
    }
    if (ts.isElementAccessExpression(node)) {
      const base = this.checker.getTypeAtLocation(node.expression)
      const index = this.checker.getIndexInfoOfType(base, ts.IndexKind.String)
      if (index?.declaration && this.declarations.has(index.declaration)) {
        this.used.add(index.declaration)
        this.register(index.declaration, node, this.accessMode(node))
      }
    }
    if (
      (ts.isPropertyAssignment(node) || ts.isMethodDeclaration(node)) &&
      ts.isObjectLiteralExpression(node.parent)
    ) {
      const context = this.checker.getContextualType(node.parent)
      if (context && ts.isIdentifier(node.name)) {
        for (const declaration of context.getNonNullableType().getProperty(node.name.text)
          ?.declarations || []) {
          if (ts.isPropertySignature(declaration) && this.declarations.has(declaration)) {
            this.register(declaration, node, 'write')
            this.used.add(declaration)
          }
        }
      }
    }
    if (ts.isIdentifier(node) || ts.isStringLiteral(node)) {
      const symbol = this.checker.getSymbolAtLocation(node)
      if (symbol)
        for (const declaration of this.unalias(symbol).declarations || []) {
          if (this.declarations.has(declaration)) {
            if (ts.isPropertySignature(declaration) || ts.isVariableDeclaration(declaration)) {
              if (ts.isVariableDeclaration(declaration)) {
                const expression =
                  ts.isPropertyAccessExpression(node.parent) && node.parent.name === node
                    ? node.parent
                    : node
                const parent = expression.parent
                if (!(
                  (ts.isPropertyAccessExpression(parent) ||
                    ts.isCallExpression(parent) ||
                    ts.isElementAccessExpression(parent)) &&
                  parent.expression === expression
                ))
                  this.register(declaration, node, 'value')
              }
              if (ts.isPropertySignature(declaration)) {
                const access = node.parent
                this.register(declaration, node, this.accessMode(access))
              }
              this.used.add(declaration)
              if (
                ts.isPropertySignature(declaration) ||
                (ts.isVariableDeclaration(declaration) &&
                  declaration.type &&
                  ts.isTypeReferenceNode(declaration.type))
              )
                this.markSignature(declaration.type!)
              this.markType(this.checker.getTypeAtLocation(node))
            }
          } else if (
            ts.isPropertySignature(declaration) &&
            ownerFile(declaration).startsWith(root + 'api/')
          ) {
            // 内联参数对象的字段归属原始签名，不另计一条顶层声明。
            this.mapMember(node)
          } else if (
            ownerFile(declaration).startsWith(root + 'facade/') &&
            (ts.isVariableDeclaration(declaration) ||
              ts.isFunctionDeclaration(declaration) ||
              ts.isMethodDeclaration(declaration) ||
              ts.isPropertyDeclaration(declaration) ||
              ts.isGetAccessorDeclaration(declaration))
          )
            this.trace(declaration)
        }
    }
    if (ts.isPropertyAccessExpression(node) || ts.isElementAccessExpression(node))
      this.markType(this.checker.getTypeAtLocation(node.expression))
    ts.forEachChild(node, (child) => this.trace(child))
  }

  // TS 的结构相容性可能先选中更宽的重载。仅在返回类型相同的真实候选中按实参类型确定原文。
  private resolveCall(call: ts.CallExpression, selected: ts.Signature): ts.Node {
    assert.ok(selected.declaration)
    const candidates = this.checker.getTypeAtLocation(call.expression).getCallSignatures()
    if (candidates.length < 2 || call.arguments.some(ts.isSpreadElement))
      return selected.declaration
    const args = call.arguments.map((arg) => this.checker.getTypeAtLocation(arg))
    let best = selected.declaration
    let bestMatches = -1
    for (const candidate of candidates) {
      if (
        !candidate.declaration ||
        !this.declarations.has(candidate.declaration) ||
        candidate.getReturnType() !== selected.getReturnType()
      )
        continue
      if (
        candidate.parameters.length < args.length ||
        candidate.parameters
          .slice(args.length)
          .some(
            (p) =>
              !(p.flags & ts.SymbolFlags.Optional) &&
              !(
                p.valueDeclaration &&
                ts.isParameter(p.valueDeclaration) &&
                p.valueDeclaration.questionToken
              ),
          )
      )
        continue
      let matches = 0
      for (const [index, arg] of args.entries()) {
        const symbol = candidate.parameters[index]!
        const parameter = this.checker.getTypeOfSymbolAtLocation(symbol, call)
        if (!this.checker.isTypeAssignableTo(arg, parameter)) {
          matches = -1
          break
        }
        if (arg === parameter) matches += args.length + 1
        else if (parameter.isUnion() && parameter.types.includes(arg)) matches++
      }
      if (
        matches > bestMatches ||
        (matches === bestMatches &&
          matches >= 0 &&
          candidate.parameters.length === args.length &&
          best &&
          best.parameters.length > args.length)
      ) {
        best = candidate.declaration
        bestMatches = matches
      }
    }
    return best
  }

  private markSignature(node: ts.Node): void {
    const visit = (part: ts.Node): void => {
      if (ts.isTypeReferenceNode(part)) {
        const symbol = this.checker.getSymbolAtLocation(part.typeName)
        if (symbol)
          for (const declaration of this.unalias(symbol).declarations || []) {
            if (this.declarations.has(declaration)) this.used.add(declaration)
          }
      }
      ts.forEachChild(part, visit)
    }
    visit(node)
  }

  private markType(type: ts.Type): void {
    if (type.isIntersection()) for (const part of type.types) this.markType(part)
    for (const symbol of [type.aliasSymbol, type.getSymbol()]) {
      if (symbol)
        for (const declaration of symbol.declarations || [])
          if (ts.isInterfaceDeclaration(declaration) || ts.isTypeAliasDeclaration(declaration))
            this.used.add(declaration)
    }
  }

  private checkType(type: ts.Type, path: string): void {
    if (this.publicTypes.has(type)) return
    this.publicTypes.add(type)
    const symbol = type.aliasSymbol || type.getSymbol()
    if (symbol?.declarations?.some((d) => ownerFile(d).startsWith(root + 'api/'))) {
      this.issues.add(path + ' 暴露原始类型 ' + symbol.name)
      return
    }
    if (
      type.flags &
      (ts.TypeFlags.Any | ts.TypeFlags.Unknown | ts.TypeFlags.Undefined | ts.TypeFlags.Null)
    ) {
      this.issues.add(path + ' 暴露 ' + this.checker.typeToString(type))
      return
    }
    if (type.aliasTypeArguments)
      for (const argument of type.aliasTypeArguments) this.checkType(argument, path + '<>')
    if (
      symbol?.name === 'Option' &&
      symbol.declarations?.some((d) => ownerFile(d).includes('node_modules/'))
    ) {
      if (type.aliasTypeArguments?.some((t) => Boolean(t.flags & ts.TypeFlags.Never)))
        this.issues.add(path + ' 暴露 Option<never>')
      return
    }
    if (type.isUnion()) {
      if (!type.types.every((t) => t.isLiteral() || Boolean(t.flags & ts.TypeFlags.BooleanLiteral)))
        this.issues.add(path + ' 暴露联合类型 ' + this.checker.typeToString(type))
      return
    }
    if (type.isIntersection()) {
      for (const part of type.types) this.checkType(part, path)
      return
    }
    if (!(type.flags & ts.TypeFlags.Object)) return
    if ((type as ts.ObjectType).objectFlags & ts.ObjectFlags.Reference) {
      for (const argument of this.checker.getTypeArguments(type as ts.TypeReference))
        this.checkType(argument, path + '<>')
    }
    // 元组各槽已按类型实参逐一检查，数字索引会把不同槽位合并成联合类型。
    if (this.checker.isTupleType(type)) return
    // UI 组件输入的联合类型和可省略属性由 UiContract 逐组件、逐字段核对。
    if (
      symbol?.declarations?.every(
        (d) => !ownerFile(d).startsWith(root) || ownerFile(d).startsWith(root + 'ui/'),
      )
    )
      return
    for (const item of this.checker.getIndexInfosOfType(type))
      this.checkType(item.type, path + '[]')
    for (const signature of [...type.getCallSignatures(), ...type.getConstructSignatures()]) {
      const ctor = signature.declaration
      if (
        ctor &&
        ts.isConstructorDeclaration(ctor) &&
        ts.getCombinedModifierFlags(ctor) & ts.ModifierFlags.Private
      )
        continue
      this.checkType(signature.getReturnType(), path + '()')
      for (const param of signature.parameters) {
        const declaration = param.valueDeclaration!
        // 尾部可省略的实参按声明逐槽检查，保留原始 Lua 调用的参数个数。
        if (
          ts.isParameter(declaration) &&
          declaration.dotDotDotToken &&
          declaration.type &&
          ts.isTupleTypeNode(declaration.type)
        ) {
          for (const slot of declaration.type.elements) {
            const value =
              ts.isNamedTupleMember(slot) || ts.isOptionalTypeNode(slot) ? slot.type : slot
            this.checkType(this.checker.getTypeFromTypeNode(value), path + '(' + param.name + ')')
          }
          continue
        }
        const t = this.checker.getTypeOfSymbolAtLocation(param, declaration)
        this.checkType(
          ts.isParameter(declaration) && declaration.questionToken && declaration.type
            ? this.checker.getTypeFromTypeNode(declaration.type)
            : t,
          path + '(' + param.name + ')',
        )
      }
    }
    for (const property of type.getProperties()) {
      const declaration = property.valueDeclaration
      if (
        !declaration ||
        ts.getCombinedModifierFlags(declaration) &
          (ts.ModifierFlags.Private | ts.ModifierFlags.Protected)
      )
        continue
      // tsc stripInternal 移除引擎句柄，另用实际发出的 .d.ts 检查最终导出。
      if (
        !declaration.getSourceFile().isDeclarationFile &&
        ts.getJSDocTags(declaration).some((tag) => tag.tagName.text === 'internal')
      )
        continue
      if (property.flags & ts.SymbolFlags.Optional)
        this.issues.add(path + '.' + property.name + ' 暴露可选字段')
      this.checkType(
        this.checker.getTypeOfSymbolAtLocation(property, declaration),
        path + '.' + property.name,
      )
    }
  }
}

/**
 * @need verification: verification-sdk-init-maker
 */
export class SdkSource {
  private constructor() {}
  public static read(path: string) {
    return readFileSync(path, 'utf8').replaceAll('\r\n', '\n')
  }
  public static literal(node: ts.Expression): unknown {
    if (ts.isStringLiteral(node)) return node.text
    if (ts.isNumericLiteral(node)) return Number(node.text)
    if (ts.isArrayLiteralExpression(node)) return node.elements.map(SdkSource.literal)
    assert.ok(ts.isObjectLiteralExpression(node))
    return Object.fromEntries(
      node.properties.map((prop) => {
        assert.ok(ts.isPropertyAssignment(prop) && ts.isIdentifier(prop.name))
        return [prop.name.text, SdkSource.literal(prop.initializer)]
      }),
    )
  }
}
