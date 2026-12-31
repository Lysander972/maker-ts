import { Dict, Option } from 'static-oop-for-aot'
import { SourceMap, type SourceMapPayload } from 'node:module'
import { dirname, relative, resolve } from 'node:path'
import ts from 'typescript'
import * as lua from 'typescript-to-lua'
import { LuaProject } from './LuaProject.ts'

/**
 * @need implementation: impl-lua-stack
 */
export class LuaStack {
  public static readonly module = '__maker_stack'
  private readonly root: string
  public readonly path: string

  public constructor(root: string, scripts: string) {
    this.root = root
    this.path = resolve(scripts, LuaStack.module + '.lua')
  }

  public readonly visitors: lua.Visitors = Dict.fromEntries([
    [
      ts.SyntaxKind.SourceFile,
      (source: ts.SourceFile, context: lua.TransformationContext): lua.File => {
        const file: lua.File = LuaProject.transformFile(source, context)
        for (const statement of file.statements) {
          if (!lua.isAssignmentStatement(statement)) continue
          const target: Option<lua.AssignmentLeftHandSideExpression> = Option.fromUndefined(
            statement.left[0],
          )
          const value: Option<lua.Expression> = Option.fromUndefined(statement.right[0])
          if (
            target.isNone() ||
            !lua.isIdentifier(target.value) ||
            target.value.text !== 'Start' ||
            value.isNone() ||
            !lua.isFunctionExpression(value.value)
          )
            continue
          const callback: lua.FunctionExpression = lua.createFunctionExpression(value.value.body)
          const run: lua.TableIndexExpression = lua.createTableIndexExpression(
            lua.createIdentifier('____makerStack'),
            lua.createStringLiteral('run'),
          )
          value.value.body = lua.createBlock([
            lua.createExpressionStatement(lua.createCallExpression(run, [callback])),
          ])
        }
        return file
      },
    ],
  ])

  public readonly beforeEmit = (
    ...[, , , files]: Parameters<NonNullable<lua.Plugin['beforeEmit']>>
  ): void => {
    for (const file of files) this.addMap(file)
    files.push({ outputPath: this.path, code: LuaStack.runtime })
  }

  private addMap(file: lua.EmitFile): void {
    const raw: Option<string> = Option.fromUndefined(file.sourceMap)
    if (raw.isNone()) return
    const payload: SourceMapPayload = JSON.parse(raw.value)
    const map: SourceMap = new SourceMap(payload)
    const key: string = relative(dirname(this.path), file.outputPath).replaceAll('\\', '/')
    const entries: string[] = []
    for (const [index, line] of file.code.split('\n').entries()) {
      let column: number = line.length - line.trimStart().length
      let entry: ReturnType<SourceMap['findEntry']> = map.findEntry(index, column)
      while ((!('originalSource' in entry) || entry.generatedLine !== index) && column < line.length) {
        column += 1
        entry = map.findEntry(index, column)
      }
      if (!('originalSource' in entry) || entry.generatedLine !== index) continue
      const source: string = relative(
        this.root,
        resolve(dirname(file.outputPath), entry.originalSource),
      ).replaceAll('\\', '/')
      entries.push(
        '[' +
          String(index + 2) +
          ']=' +
          LuaStack.quote(
            source + ':' + String(entry.originalLine + 1) + ':' + String(entry.originalColumn + 1),
          ),
      )
    }
    file.code =
      'local ____makerStack = require("' +
      LuaStack.module +
      '"); ____makerStack.register(' +
      LuaStack.quote(key) +
      ', {' +
      entries.join(',') +
      '}); return ____makerStack.run(function()\n' +
      file.code +
      '\nend)\n'
    payload.mappings = ';' + payload.mappings
    file.sourceMap = JSON.stringify(payload)
  }

  private static quote(text: string): string {
    return JSON.stringify(text)
  }

  private static readonly runtime = [
    'local stack = {}',
    'local maps = {}',
    'local active = setmetatable({}, {__mode = "k"})',
    'function stack.register(key, map)',
    '    maps[key] = map',
    '    maps[key:sub(1, -5):gsub("/", ".")] = map',
    'end',
    'local function capture(reason)',
    '    local ok, message = pcall(tostring, reason)',
    '    local frames = {ok and message or "Lua error", "TypeScript stack:"}',
    '    local level = 2',
    '    while true do',
    '        local frame = debug.getinfo(level, "Sl")',
    '        if frame == nil then break end',
    '        local path = frame.source:gsub("^@", ""):gsub("\\\\", "/")',
    '        local key = path:match("/scripts/(.+)") or path:gsub("^scripts/", "")',
    '        local map = maps[key]',
    '        local location = map and map[frame.currentline]',
    '        if location then frames[#frames + 1] = "  at " .. location end',
    '        level = level + 1',
    '    end',
    '    return table.concat(frames, "\\n")',
    'end',
    'function stack.values(...) return ... end',
    'function stack.run(callback, ...)',
    '    local thread = coroutine.running()',
    '    if active[thread] then return callback(...) end',
    '    active[thread] = true',
    '    local result = table.pack(xpcall(callback, capture, ...))',
    '    active[thread] = nil',
    '    if not result[1] then error(result[2], 0) end',
    '    return table.unpack(result, 2, result.n)',
    'end',
    'return stack',
    '',
  ].join('\n')
}
