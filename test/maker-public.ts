import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'

/**
 * @need verification: verification-author-types
 */
export class MakerPublicApi {
  private constructor() {}
  public static scan(files: ReadonlyMap<string, string>) {
    const findings = new Set<string>()
    const review = new Set<string>()
    const classes = new Map<string, string>()
    const defs = new Map<string, string>()
    const symbols = new Set<string>()
    const docs = new Map<string, string>()
    const hashes: Record<string, string> = {}
    const counts = {
      files: files.size,
      declarations: 0,
      functions: 0,
      annotations: 0,
      documents: 0,
      links: 0,
      examples: 0,
      methods: 0,
    }
    for (const [path, text] of files) {
      hashes[path] = createHash('sha256').update(text).digest('hex')
      if (path.endsWith('.md')) {
        counts.documents++
        continue
      }
      const stub = path.endsWith('.d.lua')
      if (stub) counts.declarations++
      let owner = ''
      let params: string[] = []
      let start = 0
      let signature: string[] = []
      const fields = new Map<string, string>()
      for (const [i, raw] of text.split('\n').entries()) {
        const line = raw.trim()
        const at = path + ':' + (i + 1)
        if (line.startsWith('---@class ')) {
          owner = line.slice(10).split(' ')[0]!.split(':')[0]!
          if (stub && classes.has(owner))
            review.add('重复类 ' + owner + ' ' + classes.get(owner) + ' / ' + at)
          if (stub) classes.set(owner, at)
        }
        if (line.startsWith('---@field ')) {
          counts.annotations++
          const tokens = line.slice(10).split(' ')
          if (['private', 'public', 'protected'].includes(tokens[0]!)) tokens.shift()
          const key =
            owner +
            '.' +
            tokens[0]!.replace('?', '') +
            (tokens[1]?.startsWith('fun(') ? line.slice(line.indexOf('fun(')) : '')
          if (fields.has(key)) review.add('重复字段 ' + key + ' ' + fields.get(key) + ' / ' + at)
          fields.set(key, at)
        }
        if (line.startsWith('---@param ') || line.startsWith('---@return ')) signature.push(line)
        if (line.startsWith('---@param ')) {
          if (!params.length) start = i + 1
          params.push(line.slice(10).trim().split(' ')[0]!.replace('?', ''))
        }
        if (line.startsWith('function ') || line.startsWith('local function ')) {
          counts.functions++
          const name = line.split('function ')[1]!.split('(')[0]!.trim()
          const args = line
            .slice(line.indexOf('(') + 1)
            .split(')')[0]!
            .split(',')
            .map((a) => a.trim())
            .filter(Boolean)
          symbols.add(name.replace(':', '.'))
          if (stub) {
            const sig = name + '(' + args.join(',') + ') ' + signature.join(' ')
            if (defs.has(sig)) review.add('重复签名 ' + sig + ' ' + defs.get(sig) + ' / ' + at)
            defs.set(sig, at)
            symbols.add(name)
          }
          if (
            (stub || !line.startsWith('local ')) &&
            params.length &&
            line.includes(')') &&
            params.join(',') !== args.join(',')
          ) {
            const detail =
              '形参 ' +
              name +
              ' ' +
              path +
              ':' +
              start +
              ' [' +
              params.join(',') +
              '] / ' +
              (i + 1) +
              ' [' +
              args.join(',') +
              ']'
            if (stub) findings.add(detail)
            else review.add(detail)
          }
          params = []
          signature = []
        } else if (line && !line.startsWith('--')) {
          params = []
          signature = []
        }
      }
    }
    for (const [path, text] of files) {
      if (!path.endsWith('.md')) continue
      for (const [i, line] of text.split('\n').entries()) {
        const at = path + ':' + (i + 1)
        // eslint-disable-next-line maker-test-regex/usage -- 提取 Markdown 中指向官方声明的文件引用。
        for (const hit of line.matchAll(/\.emmylua\/([\w.\/-]+\.d\.lua)/g)) {
          counts.links++
          if (!files.has(hit[0])) review.add('声明链接 ' + hit[0] + ' ' + at)
        }
        // eslint-disable-next-line maker-test-regex/usage -- 限定显式类名和方法，实例变量无法静态推断。
        for (const hit of line.matchAll(/\b([A-Z]\w*)[.:](\w+)\s*\(/g)) {
          counts.examples++
          const [, name, method] = hit
          if (!classes.has(name!)) continue
          counts.methods++
          const member = name + '.' + method
          if (!symbols.has(member) && !symbols.has(name + ':' + method) && !docs.has(member))
            docs.set(member, at)
        }
      }
    }
    for (const [member, at] of docs) review.add('文档调用未见同名声明 ' + member + ' ' + at)
    return { counts, hashes, findings: [...findings].sort(), review: [...review].sort() }
  }
  public static verify(
    ui: ReturnType<typeof import('./maker-ui.ts').MakerUiInput.read>,
    api: ReturnType<typeof MakerPublicApi.scan>,
    uses: ReturnType<typeof MakerPublicApi.scanUiUses>,
  ) {
    const digest = (value: object) =>
      createHash('sha256').update(JSON.stringify(value)).digest('hex')
    assert.equal(
      digest(ui),
      '42747c53cd124829e24d08fc54c6cc46c87684d8dc6a8ce00b16478bdc58e14e',
      'UI 组件与 Inspector',
    )
    assert.equal(
      digest(api),
      '63761e8eef32cc6c0cc22de56aec4bb42df300138d4af255279258f0fd6d7088',
      '引擎声明与文档',
    )
    assert.equal(
      digest(uses),
      'b824fc8e481c42d96abc0c0de88533e09bdd4b4dcb4b7cb1e3635ed50a34bd4c',
      'UI 使用情况',
    )
  }
  public static scanUiUses(
    files: ReadonlyMap<string, string>,
    ui: ReturnType<typeof import('./maker-ui.ts').MakerUiInput.read>,
  ) {
    const missing: string[] = []
    const callbacks: string[] = []
    const enums: string[] = []
    const docs: string[] = []
    let references = 0
    const globalKeys = Object.keys(ui.schema.Widget!).concat(
      ui.components.Widget!.map((line) => line.split(' ')[0]!.replace('?', '')),
    )
    const properties = new Map<string, Set<string>>()
    for (const [component, fields] of Object.entries(ui.components)) {
      const path = Object.keys(ui.files).find((k) => k.endsWith('/' + component + '.lua'))!
      const code = files.get('urhox-libs/UI/' + path)!
      const known = new Set(globalKeys)
      if (component in ui.schema)
        for (const key of Object.keys(ui.schema[component]!)) known.add(key)
      const events = new Map<string, number>()
      for (const field of fields) {
        const key = field.split(' ')[0]!.replace('?', '')
        known.add(key)
        if (key.startsWith('on') && field.includes('fun('))
          events.set(key, field.split('fun(')[1]!.split(')')[0]!.split(',').filter(Boolean).length)
        const options = ui.schema[component]?.[key]
        if (Array.isArray(options) && field.includes('"') && field.includes('|')) {
          const declared = field
            .replace(' (default) |', ' |')
            .split(' (default:')[0]!
            .split('"')
            .filter((_, i) => i % 2 === 1)
          const absent = declared.filter((value) => !options.includes(value))
          const extra = options.filter((value) => !declared.includes(value))
          if (absent.length || extra.length)
            enums.push(
              component +
                '.' +
                key +
                ' 注解独有 [' +
                absent.join(',') +
                '] Inspector 独有 [' +
                extra.join(',') +
                ']',
            )
        }
      }
      properties.set(component, known)
      const seen = new Set<string>()
      for (const [i, line] of code.split('\n').entries()) {
        const body = line.split('--')[0]!
        // eslint-disable-next-line maker-test-regex/usage -- 仅采集当前模块 props 的点访问，排除其他实例的属性。
        for (const hit of body.matchAll(/(?<![\w.])(?:self\.)?props\.(\w+)/g)) {
          references++
          const key = hit[1]!
          if (!known.has(key) && !key.endsWith('_') && !seen.has(key)) {
            missing.push(component + '.' + key + ' ' + path + ':' + (i + 1))
            seen.add(key)
          }
        }
        // eslint-disable-next-line maker-test-regex/usage -- 只计不含嵌套表达式的直接回调参数，避免误拆内层逗号。
        for (const hit of body.matchAll(/\b(?:self\.|props\.)(on[A-Z]\w*?)_?\(([^(){}]*)\)/g)) {
          const key = hit[1]!,
            arity = hit[2]!.split(',').filter(Boolean).length
          if (events.has(key) && events.get(key) !== arity)
            callbacks.push(
              component +
                '.' +
                key +
                ' ' +
                path +
                ':' +
                (i + 1) +
                ' 注解 ' +
                events.get(key) +
                ' 项，调用 ' +
                arity +
                ' 项',
            )
        }
      }
    }
    let section = ''
    const guide = 'engine-docs/recipes/ui-widgets.md'
    for (const [i, line] of files.get(guide)!.split('\n').entries()) {
      if (line.startsWith('### ')) section = line.slice(4).split(' ')[0]!
      if (!line.startsWith('|') || !properties.has(section)) continue
      const cell = line.split('|')[1]!
      for (const name of cell.split('`').filter((_, index) => index % 2 === 1)) {
        // eslint-disable-next-line maker-test-regex/usage -- 只对照文档表格第一列中可用作属性名的标识符。
        if (/^[a-z][A-Za-z0-9]*$/.test(name) && !properties.get(section)!.has(name))
          docs.push(section + '.' + name + ' ' + guide + ':' + (i + 1))
      }
    }
    return {
      references,
      missing: missing.sort(),
      callbacks: callbacks.sort(),
      enums: enums.sort(),
      docs: docs.sort(),
    }
  }
}
