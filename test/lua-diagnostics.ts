import { TypeScriptDeclarationSerializer } from '../src/sdk/TypeScriptDeclarationSerializer.ts'
import { LuaDeclarationAnalyzer } from '../src/sdk/LuaDeclarationAnalyzer.ts'
import { DevKit } from '../src/sdk/DevKit.ts'
import { MakerVendor } from '../src/infrastructure/maker/vendor.ts'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { homedir } from 'node:os'
import { basename, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import * as lsp from 'vscode-languageserver-protocol/node.js'
const executable = join(
  homedir(),
  '.taptap-maker/lua-lsp-venv/Lib/site-packages/maker_lua_lsp/bin/emmylua_ls.exe',
)
const settings = {
  runtime: { version: 'Lua5.4', requireLikeFunction: ['tolua'] },
  diagnostics: { enable: true, globals: ['tolua'] },
}

/**
 * @need verification: ver-sdk-probe
 * @need verification: verification-lua-lsp
 */
export async function openSdkDocuments(client: lsp.ProtocolConnection, root: string) {
  const kit = await DevKit.load(MakerVendor.load())
  const open = async (path: string, text: string) => {
    await client.sendNotification(lsp.DidOpenTextDocumentNotification.type, {
      textDocument: {
        uri: pathToFileURL(join(root, path)).href,
        languageId: 'lua',
        version: 1,
        text,
      },
    })
  }
  // 同一类在多个文件中追加方法时，语言服务器会在类表初始化时重建字段索引。
  // 按原始声明建立依赖，等定义文件完成索引后再发送扩展文件。
  const declarations = new LuaDeclarationAnalyzer(kit.version).analyze(kit.declarations)
  const effective = new TypeScriptDeclarationSerializer().effective(declarations.entries)
  const classes = new Map(
    effective
      .filter((item) => item.kind === 'value' && !item.owner && item.declaration.endsWith('= {}'))
      .map((item) => [item.name, item.source.slice(9)]),
  )
  const pending = new Map([...kit.declarations.keys()].map((file) => [file, new Set<string>()]))
  for (const item of effective) {
    if (item.kind !== 'function') continue
    const owner = classes.get(item.owner)
    const file = item.source.slice(9)
    if (owner && owner !== file) pending.get(file)!.add(owner)
  }
  while (pending.size > 0) {
    const group = [...pending]
      .filter(([, deps]) => [...deps].every((file) => !pending.has(file)))
      .map(([file]) => file)
    assert.ok(group.length > 0, 'SDK 声明依赖成环 ' + [...pending.keys()].join(','))
    for (const file of group) {
      await open('.emmylua/' + file, kit.declarations.get(file)!)
      pending.delete(file)
    }
    const referenced = new Set([...pending.values()].flatMap((deps) => [...deps]))
    for (const file of group)
      if (referenced.has(file))
        await client.sendRequest(lsp.DocumentDiagnosticRequest.type, {
          textDocument: { uri: pathToFileURL(join(root, '.emmylua', file)).href },
        })
  }
  for (const [file, source] of kit.files)
    if (file.startsWith('urhox-libs/') && file.endsWith('.lua')) await open(file, source)
}

/**
 * @need verification: ver-sdk-probe
 */
export async function luaDiagnostics(
  root: string,
  name: string,
  files: ReadonlyMap<string, string>,
  signal: AbortSignal,
) {
  const server = spawn(executable, ['--resources-path', 'none', '--log-level', 'error'], {
    cwd: root,
    windowsHide: true,
    signal,
  })
  await once(server, 'spawn')
  const closed = once(server, 'close')
  const reader = new lsp.StreamMessageReader(server.stdout)
  // node:test 已限制整轮耗时，流关闭后不再为半截的工作区通知启动重复计时器。
  reader.partialMessageTimeout = 0
  const client = lsp.createProtocolConnection(reader, new lsp.StreamMessageWriter(server.stdin))
  const ready = Promise.withResolvers<void>()
  client.onClose(() => ready.reject(new Error('Lua LSP exited during initialization')))
  client.onRequest(lsp.ConfigurationRequest.type, ({ items }) => items.map(() => settings))
  client.onRequest(lsp.RegistrationRequest.type, () => {})
  const checked = new Set<string>()
  client.onNotification(lsp.PublishDiagnosticsNotification.type, ({ uri }) => {
    if (files.has(uri)) checked.add(uri)
    if (checked.size === files.size) ready.resolve()
  })
  client.listen()
  try {
    const rootUri = pathToFileURL(root).href
    const init = await client.sendRequest(lsp.InitializeRequest.type, {
      processId: process.pid,
      rootUri,
      workspaceFolders: [{ name, uri: rootUri }],
      capabilities: {
        workspace: { configuration: true, didChangeWatchedFiles: { dynamicRegistration: true } },
        textDocument: { publishDiagnostics: {} },
      },
    })
    await client.sendNotification(lsp.InitializedNotification.type, {})
    await openSdkDocuments(client, root)
    for (const [uri, text] of files)
      await client.sendNotification(lsp.DidOpenTextDocumentNotification.type, {
        textDocument: { uri, languageId: 'lua', version: 1, text },
      })
    await ready.promise
    const pull = async (uri: string) => {
      const report = await client.sendRequest(lsp.DocumentDiagnosticRequest.type, {
        textDocument: { uri },
      })
      assert.equal(report.kind, 'full')
      return report.items
    }

    const problems = []
    for (const [uri, text] of files) {
      const lines = text.split('\n')
      for (const diagnostic of await pull(uri)) {
        const { start } = diagnostic.range
        problems.push({
          file: basename(uri),
          line: start.line + 1,
          column: start.character + 1,
          severity: diagnostic.severity,
          code: diagnostic.code,
          message: diagnostic.message,
          source: lines[start.line]?.trim().slice(0, 200),
        })
      }
    }
    console.log(name, init.serverInfo, files.size, 'files', problems.length, 'diagnostics')
    await client.sendRequest(lsp.ShutdownRequest.type)
    await client.sendNotification(lsp.ExitNotification.type)
    await closed
    return problems
  } finally {
    client.dispose()
    server.kill()
    await closed
  }
}
