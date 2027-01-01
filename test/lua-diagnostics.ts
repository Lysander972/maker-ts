import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { homedir } from 'node:os'
import { basename, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import * as lsp from 'vscode-languageserver-protocol/node.js'
import {SdkPatches} from '../src/sdk/SdkPatches.ts'
const executable = join(
  homedir(),
  '.taptap-maker/lua-lsp-venv/Lib/site-packages/maker_lua_lsp/bin/emmylua_ls.exe',
)
const settings = {
  runtime: { version: 'Lua5.4', requireLikeFunction: ['tolua'] },
  workspace: {
    library: [SdkPatches.output],
    packages: [resolve('workspaces/maker-empty/urhox-libs')],
  },
  diagnostics: { enable: true, globals: ['tolua'] },
}


/**
 * @need verification: ver-sdk-probe
 * @need verification: verification-lua-lsp
 */
export async function luaDiagnostics(root:string, name:string, files:ReadonlyMap<string,string>,signal:AbortSignal){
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
    client.onNotification(lsp.PublishDiagnosticsNotification.type, ({ uri, diagnostics }) => {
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
      for(const [uri,text] of files)await client.sendNotification(lsp.DidOpenTextDocumentNotification.type,{textDocument:{uri,languageId:'lua',version:1,text}})
      await ready.promise
      const pull = async (uri: string) => {
        const report = await client.sendRequest(lsp.DocumentDiagnosticRequest.type, {
          textDocument: { uri },
        })
        assert.equal(report.kind, 'full')
        return report.items
      }

      const problems:string[]=[]
      for(const [uri,text] of files){
        const lines=text.split('\n')
        for(const d of await pull(uri)){
          const {start}=d.range
          problems.push(basename(uri)+':'+(start.line+1)+' '+String(d.code)+' '+String(d.severity)+' '+d.message+' '+lines[start.line]?.trim().slice(0,140))
        }
      }
      console.log(name,init.serverInfo,files.size,'files',problems.length,'problems')
      await client.sendRequest(lsp.ShutdownRequest.type)
      await client.sendNotification(lsp.ExitNotification.type)
      await closed
      return problems
    }finally{
      client.dispose()
      server.kill()
      await closed
    }
}
