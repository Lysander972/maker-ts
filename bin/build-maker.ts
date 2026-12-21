import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, copyFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

// @need implementation: impl-maker-workspace-commands
// 0.0.47 只发布一个压缩后的可执行入口。固定原件后在构建期裁剪，不改安装目录。
const source = fileURLToPath(import.meta.resolve('@taptap/maker'))
let code = readFileSync(source, 'utf8')
if (
  createHash('sha256').update(code).digest('hex') !==
  '576ae9af4823000bedda2bee4146f7a31d5a27a5ad2508e6a0be289974599ea1'
)
  throw new Error('Maker 发行文件已变更，需核对构建补丁与库接口')

const patches: [string, string, string][] = [
  // 去掉独立应用启动、信号处理和默认 stdio 服务。
  ['installCrashLogging();async function main()', 'function installCrashLogging()', ''],

  [
    "import { createRequire } from 'node:module';",
    'var __create=',
    'const __MAKER_BUNDLE_URL__ = require("node:url").pathToFileURL(__filename).href;',
  ],
  // 保留官方身份交换、创建/选择和拉取。避免安装开发环境或写入 IDE。
  [
    ',skipMcpInstall=booleanOption(parsed,"skip_mcp_install");emit(ctx,"init_start"',
    'let pat=await resolvePat(parsed,ctx)',
    ';ensureGitAvailable();',
  ],
  [
    'emit(ctx,"app","Maker app selected"',
    'ensureInitTargetCanRecordProject(targetDir,existingProjectConfig',
    '',
  ],
  [
    ',saveProjectConfig(targetDir,{project_id:selected.id',
    'await cloneMakerProject({appId:selected.id',
    ';',
  ],
  [
    ',onProgress:progress=>emitProgress(ctx,"clone",progress)',
    'async function runDoctor(parsed,ctx)',
    '});saveProjectConfig(targetDir,{project_id:selected.id,user_id:selected.user_id||existingProjectConfig?.user_id,sce_endpoint:selected.sce_endpoint||existingProjectConfig?.sce_endpoint});return selected.id}',
  ],
  [
    'function emit(ctx,step,message,data){',
    'function emitProgress(ctx,step,progress)',
    'function emit(ctx,step,message,data){if(ctx.silent)return;writeJson3({step,status:"ok",message,data})}',
  ],
  // 官方 JS 已校验请求并取得项目写锁。只替换锁内的解释器调用。
  [
    ',temporary;try{let python=await checkMakerPythonEnvironmentAsync(signal);if(!python.ready||!python.python)throw new Error("Python 环境未就绪',
    'var RESOURCE_META_TOOL,init_resourceMeta=',
    ';try{return {...new MakerMetadata(root2).generate(args.paths),generatorCommit:PREVIEW_BUILDER_COMMIT}}finally{await release()}}',
  ],
  // 已编译工程直接用 Runtime 的本地目录模式，保留官方验证与截图报告。
  [
    'if(classification.preparation_required?(preparation=await preparePreviewProject(project,directory3,signal,options3.entry',
    'await requirePlainPreviewSource(project,signal),signal.aborted',
    'if(',
  ],

  [
    'if(classification.preparation_required?(assets=await startPreviewAssetServer(source2,signal),cache2=openPreviewDownloadCache(path59',
    'args=[runtimeEntry,"-tapcode_dir="+source2]',
    'if(',
  ],
  // 证据由工作区直接持有。保留官方目录互斥和真实会话检查。
  [
    'async function historyRoot(project,create=!1){',
    'async function runDirectory(project,id2)',
    'async function historyRoot(project,create=false){const root=path52.resolve(project,"../.maker/verification");if(create)await fs46.promises.mkdir(root,{recursive:true});return root}',
  ],

  [
    'process.stderr.write(JSON.stringify({event:"validation.started",...paths})',
    'let output2;try{if(writePrivateJson(paths.invocation_path',
    '',
  ],

  [
    'try{output2.warnings=[...Array.isArray(output2.warnings)?output2.warnings:[],...await cleanValidationHistory(project',
    'if(finishValidationRun(run2,output2),typeof options3.output_dir',
    '',
  ],
  // 复用官方工具处理器、代理鉴权、会话和重试逻辑，在内存中传递请求。
  [
    'async function startMakerMcpServer(){',
    'if(name==="maker_build_current_directory"){let args=request2.params.arguments',
    'async function invokeMaker(name,input,remoteProxyManager){const access=await resolveMakerMcpAccessState(getMakerEnvironment(void 0,input.target_dir));if(access.blocked)throw new Error(access.message);const request2={params:{name,arguments:input}},extra={},listClientRoots=undefined;try{',
  ],

  [
    'CANVAS_LINKED_ASSET_TOOLS.has(name)&&readWorkbenchSettings',
    'let result=await callRemoteProxyTool({targetDir:proxyProject.targetDir',
    '',
  ],

  [
    '}}});let transport=new StdioServerTransport;await server.connect(transport),installMakerServerExitHandlers',
    'async function resolveMakerMcpAccessState',
    '}}}',
  ],

  [
    ',proxyServer=resolveEmbeddedProxyCommand();return{projectRoot:',
    'function resolveRunnableMakerCliArgv(',
    ';return{projectRoot:identify.projectRoot,serverUrl,env,projectId,projectPath,userId,proxyConfigJson}}',
  ],
  // 连接管理器直接持有上游 HTTP 代理，复用其会话、鉴权与重试。
  [
    'function createDefaultTransport(context)',
    'function createMakerRemoteProxyManager(options3={})',
    'function createDefaultClient(context){const config=JSON.parse(context.proxyConfigJson);validateConfig(config);config.options.verbose=false;return new TapTapMCPProxy(applyDefaults(config),MAKER_PROXY_RUNTIME_OPTIONS)}',
  ],

  [
    'createClient=options3.createClient||createDefaultClient,createTransport=',
    'closed=!1,closePromise,closeEntry=',
    '',
  ],

  [
    'try{await entry.client.close()}finally{await entry.transport.close()}',
    ').then(()=>{retiredEntries.delete(entry)',
    'await entry.client.cleanup()}',
  ],

  [
    'let transport=createTransport(context),client=createClient(context,',
    'connectPromise:Promise.resolve(client)',
    'let client=createDefaultClient(context),entry={key:key2,projectRoot:context.projectRoot,client,',
  ],

  [
    'connections.set(key2,entry),client.onclose=',
    'try{return await entry.connectPromise,entry}',
    'connections.set(key2,entry),entry.connectPromise=client.connectToServer();',
  ],

  [
    'let tools2=(await withStdioRequestCleanup(void 0,requestOptions=>client.listTools',
    'return connections.get(key2)?.client===client',
    'let tools2=client.filterListedTools(await client.client.listTools()).tools;',
  ],

  [
    'await withStdioRequestCleanup(requestOptions,scopedOptions=>client.callTool',
    'getCachedTools(context)',
    'await client.dispatch(request2,requestOptions)))},',
  ],

  [
    ',this.server=new Server({name:"taptap-proxy"',
    '}createClient(){return new Client({name:"taptap-proxy-client"',
    '',
  ],

  ['async start(){this.log("info",`TapTap MCP Proxy v', 'buildSessionHeaders(){', ''],

  [
    'this.reconnecting&&(this.recoveryMode==="compatible"&&await this.notifyReconnected()',
    'this.reconnecting=!1)}catch(error2){throw this.connected=',
    'this.reconnecting&&(await this.processPendingRequests(),',
  ],

  [
    'async notifyReconnected(){try{await this.server.notification',
    'this.assertToolExposed(name);let shouldInjectParams=',
    'async dispatch({name,arguments:args},callToolOptions){',
  ],

  [
    'let progressToken=request2.params._meta?.progressToken,callToolOptions=',
    'if(!this.isToolReplayable(name))return createNonReplayableToolResult(name,"not_executed")',
    'if(!this.connected){',
  ],

  [
    'throw error2}})}};init_proxyPolicy();init_lifecycle();',
    'function installCrashLogging()',
    'throw error2}}};init_proxyPolicy();init_lifecycle();',
  ],
  // 去掉通过另一个 CLI 转发请求和自动刷新预览的路径。
  [
    'let callTool=options3.manager?async()=>',
    'let dispatched=!1;try{return proxy=createProxy()',
    'let callTool=async()=>{',
  ],

  [
    '}:async()=>{let dispatched=!1,client;try{proxy=createProxy();',
    ',materialize=async result2=>',
    '}',
  ],

  [
    'callBuild=options3.remoteProxyManager?async()=>',
    '(proxy=createProxy(),await options3.remoteProxyManager.callTool',
    'callBuild=async()=>',
  ],

  [
    ':async()=>{let transport=trackMakerChildTransport(new HiddenStdioClientTransport({command:proxy.command',
    ',result=await retryMakerProxyOperation(callBuild',
    '',
  ],

  [
    'return attachBuildSuccessSideEffects(buildCallResult,',
    'function createMakerRemoteBuildError(result)',
    'if(isRemoteBuildFailureResult(buildCallResult))throw new RemoteBuildFailedError(buildCallResult);return buildCallResult}',
  ],

  [
    ',pidFile=path122.join(runtimeDir,"watcher.pid"),replacedWatcher=',
    'runtimeLogClient=createRemoteRuntimeLogClient(proxy,timeoutMs)',
    ',',
  ],

  [
    'function createRemoteRuntimeLogClient(proxy,timeoutMs=36e5,options3={})',
    'try{return normalizeRuntimeLogQueryResult(result)}',
    'function createRemoteRuntimeLogClient(proxy,timeoutMs=36e5){const manager=createMakerRemoteProxyManager(),close=()=>manager.closeAll();return{call:async args=>{const result=await manager.callTool(proxy,{name:"query_runtime_logs",arguments:args},{timeout:timeoutMs});',
  ],
  // 工具仓库锁定版本，引擎由 runtime install/update 显式维护。工作台不轮询外部服务。
  [
    'periodicChecks.has("lua-lsp.status")||periodicChecks.register(',
    'previewsActive=()=>{try{return options3.hasActivePreview',
    'periodicChecks.start();let luaLspStatus=()=>({ready:false,status:"managed",version:null,nextAction:"pnpm run maker check"}),',
  ],
  [
    'fetchRuntimeRelease:signal=>fetchRuntimeRelease(signal),fetchWebRuntimeRelease:signal=>fetchWebRuntimeRelease(signal),html:getConsoleHtml2()',
    'historyFile:path106.join(home(),"tasks.json")',
    'html:getConsoleHtml2(),version:VERSION3,packageRoot:path106.resolve(process.cwd()),distribution:"maker-ts",',
  ],
  // 所有工作台动作交回工作区。上游只持有预览会话和原生操作。
  [
    'function createConsoleExecutor(options3){',
    'var init_executor=',
    'function createConsoleExecutor({previewOwner,dispatch}){return task=>dispatch(task,previewOwner)}',
  ],
  [
    'async function executeBuildCommand(directory3,injected)',
    'init_qrcodePreflight();init_qrcodeInteraction();init_git2();async function executeQrcodeCommand(',
    '',
  ],
  [
    'async function ensureSession(allowLegacy=',
    'async function canvasConsoleConnection(',
    'let workspaceConsole;async function ensureSession(){const running=await availableSession();if(running){ensureSessionLauncher(running);return running}workspaceConsole=await runConsoleSupervisor();return readSession()}',
  ],
  // Web 使用官方资源服务器的访问检查和本地引擎，在内存文件系统挂载同一份编译产物。
  [
    'let localBundle=this.webRuntimeDir?loadLocalWebRuntimeBundle(this.webRuntimeDir):void 0,[rawHtml,preparation]=',
    'if(this.stopping)throw new Error("CANCELLED");let baseHtml=authMode===',
    'const localBundle=loadLocalWebRuntimeBundle(this.webRuntimeDir),rawHtml=localBundle.playerHtml,preparation={source_directory:project};await requirePlainPreviewSource(project,this.abort.signal);',
  ],
  [
    'let root2=fs36.realpathSync(path42.join(source2,"dist")),assetMap=',
    'let prefix=web?"/game/":',
    'const files=workspaceWebFiles(source2),webRuntimeBundle=web.runtimeBundle,liveDevHub=createLiveDevHub(source2,files.values());webRuntimeBundle.indexJsContent=workspacePlayer(webRuntimeBundle.indexJsContent);',
  ],
  [
    'let routeRel=pathname.startsWith(prefix)?pathname.slice(prefix.length):void 0,filename4=',
    'serveLocalFile(request2,response,filename4,!1)});server.maxConnections=',
    'const file=files.get(pathname);if(!file||closing){response.writeHead(404).end();return}const filename4=file;',
  ],
  // 原生交互预览与验收都直接使用编译目录。保留引擎进程、网络参数和上游刷新机制。
  [
    ',requiresPreparation=classification.preparation_required;if(requiresPreparation?',
    'let server=playerLogin?void 0:await preparePreviewServer(source2,project',
    ';await requirePlainPreviewSource(project,this.abort.signal);if(this.stopping)throw new Error("CANCELLED");const source2=project;this.mode="local-resource-dirs";',
  ],
  [
    'let cacheRoot2;if(requiresPreparation){this.assets=await startPreviewAssetServer(',
    'child=spawn5(this.executable,[...runtimeArgs',
    'let child;try{this.launching();const runtimeArgs=[entry,"-tapcode_dir="+source2];',
  ],
  [
    'let launch=await launchPreviewSupervisorProcess({execPath:process.execPath,execArgv:process.execArgv,entry:process.argv[1],project,sessionId:',
    'var ACTIONS,init_preview=',
    'throw new Error("工作区预览需要当前进程托管")}',
  ],
  [
    'server.closed.then(()=>{cleanup(),process.removeListener("exit",cleanup)',
    '}catch(error2){throw release(),error2}}async function claimConsoleServerLock',
    'server.closed.then(()=>{cleanup(),process.removeListener("exit",cleanup),process.removeListener("SIGTERM",shutdown),process.removeListener("SIGINT",shutdown)});return server',
  ],
  // 工作台未连接时，下一步由本项目 CLI 管理，避免提示用户另开官方进程。
  [
    "next_action:'当前项目没有已连接的自由画布页。",
    '}:{}});return}if(action==="inspect"&&options3.saved',
    "next_action:'请运行 pnpm run maker console open --page canvas，连接返回的工作台地址。'",
  ],
  // 直接导出命令使用的函数。登录只从标准输入读取 PAT。
  ['async function runMakerCli(argv)', 'function runPluginLifecycle(parsed,ctx)', ''],

  [
    'async function resolvePatSet(parsed,ctx)',
    'async function runMcpInstall(parsed,ctx)',
    'function resolvePatSet(){const pat=fs117.readFileSync(0,"utf8").trim();if(!pat)throw new Error("请从标准输入提供 Maker PAT");return pat}',
  ],
]
for (const [start, end, replacement] of patches) {
  const from = code.indexOf(start)
  const to = code.indexOf(end, from + start.length)
  if (from < 0 || to < 0) throw new Error('Maker 补丁位置缺失 ' + start)
  code = code.slice(0, from) + replacement + code.slice(to)
}

// 直接从上游局部变量提取命令选项，使校验和帮助使用同一份数据。
function expose(
  name: string,
  start: string,
  end: string,
  reference: string,
  marker: string,
): string {
  const from = code.indexOf(start + marker)
  const to = code.indexOf(end, from + start.length)
  if (from < 0 || to < 0) throw new Error('Maker 声明缺失 ' + name)
  const value = code.slice(from + start.length, to)
  code = code.slice(0, from + start.length) + reference + code.slice(to)
  return value
}
const uiOptions = expose(
  'ui',
  'let allowed=',
  ';if(!action||!Object.hasOwn(allowed,action))throw new ConsoleError("使用 ui',
  'uiOptions',
  '{capabilities:[],"nanovg-adapter":',
)
const projectOptions = expose(
  'project-check',
  'let allowed=',
  ';if(!action||!Object.hasOwn(allowed,action)||positionals.length)',
  'projectOptions',
  '{capabilities:[],collect:',
)
const canvasOptions = expose(
  'canvas',
  'let localOptions=',
  ',automationAction=canvasAutomationCapabilities()',
  'canvasOptions',
  '{capabilities:[],"model-settings":',
)
const canvasFields = expose(
  'canvas flags',
  'let allowed=new Set(',
  ');for(let key2 of Object.keys(options3))if(!allowed.has(key2))throw new Error(action+',
  'canvasFields(action,automationAction)',
  '["target_dir","session_id","json","env",',
)
const uiCapabilities = expose(
  'ui capabilities',
  'if(action==="capabilities"){print(',
  ');return}if(action==="nanovg-adapter")',
  'workspaceUi()',
  '{...uiCliCapabilities',
)
code += [
  'const uiOptions=' +
    uiOptions +
    ',projectOptions=' +
    projectOptions +
    ',canvasOptions=' +
    canvasOptions +
    ';',
  'function canvasFields(action,automationAction){const localOptions=canvasOptions;return ' +
    canvasFields +
    '}',
  'function workspaceUi(){return ' + uiCapabilities + '}',
  'function workspaceDeclarations(){const canvas=canvasAutomationCapabilities();return {ui:uiOptions,"project-check":projectOptions,canvas:Object.fromEntries([...Object.keys(canvasOptions),...canvas.actions].map(action=>[action,canvasFields(action,canvas.actions.includes(action))])),svg:commandContracts}}',
  'const descriptions={ui:workspaceUi,canvas:canvasAutomationCapabilities,"project-check":()=>projectCheckCapabilities,svg:()=>({ok:true,...capabilities,designSystem:getDesignSystemManifest()})};',
].join('\n')

code += '\nimport {AsyncLocalStorage as WorkspaceScope} from "node:async_hooks";\n'
code += '\nimport {workspaceWebFiles,workspacePlayer} from "./maker-web.ts";\n'
code += '\nimport {MakerMetadata} from "./maker-meta.ts";\n'

code = code
  .replace('...localBundle?{webRuntimeDir:localBundle.directory}:{}', 'runtimeBundle:localBundle')
  .replace(
    'if(!closing&&pathname==="/ui-live/leave")',
    'if(!closing&&pathname==="/game/files"){sendJson2([...files.keys()]);return}if(!closing&&pathname==="/game/project.json"){serveLocalFile(request2,response,files.get("/game/.project%2Fproject.json"),false);return}if(!closing&&pathname==="/ui-live/leave")',
  )
  .replace(
    'createConsoleExecutor({entry:process.argv[1],previewOwner})',
    'createConsoleExecutor({previewOwner,dispatch:workspaceScope.getStore()})',
  )
  .replace('warnings=repairLocalValidationSkillFilter(project)', 'warnings=[]')
  .replace(
    'cwd:source2,shell:!1,detached:!1,windowsHide:!1',
    'cwd:source2,shell:!1,detached:!1,windowsHide:!0',
  )
// Runtime 在没有任何 Lua 日志时只宣布文件名，首次写入才创建文件。
code = code.replace(
  'if(clearInterval(this.timer),!this.filename)return!0;',
  'if(clearInterval(this.timer),!this.filename||(!this.offset&&!fs38.existsSync(this.filename)))return!0;',
)

code = code.replace('resolveEmbeddedProxyCommand:()=>resolveEmbeddedProxyCommand,', '')

const tracking = 'return reportMakerMcpActivityFromPromise(contextPromise,'

while (code.includes(tracking)) {
  const from = code.indexOf(tracking)
  const to = code.indexOf('}),', from)
  if (to < 0) throw new Error('未找到上游工具结果')
  code = code.slice(0, from) + 'return ' + code.slice(to + 3)
}

code = code.replace(
  'this.closeClientSafely("cleanup")}',
  'return this.closeClientSafely("cleanup")}',
)

code = code.replace('pid_file:pidFile,pid:process.pid,...replacedWatcher,', '')

code = code.replace(
  'call:mcp.callRemoteProxyTool,prepare:',
  'call:args=>withProxy(manager=>callRemoteProxyTool({...args,manager})),prepare:',
)
code = code
  .replace(
    'return createConsoleLauncherIdentity(VERSION3,',
    'return createConsoleLauncherIdentity("maker-ts-"+VERSION3,',
  )
  .replace(
    'action==="stop"&&await request(session,"/api/shutdown",{})',
    'action==="stop"&&(ensureSessionLauncher(session),await request(session,"/api/shutdown",{}))',
  )
  .replace(
    'cwd:source2,stdio:["pipe","pipe","pipe"],windowsHide:!1',
    'cwd:source2,stdio:["pipe","pipe","pipe"],windowsHide:!0',
  )
  .replace(
    'cliScope=targetDir?"--target-dir "+JSON.stringify(targetDir):"--standalone"',
    'cliScope=""',
  )
  .replace(
    'scopeArgs=store.projectRoot?["--target-dir",store.projectRoot]:["--standalone"]',
    'scopeArgs=[]',
  )
  .replace('...scope2?.targetDir?["--target-dir",scope2.targetDir]:["--standalone"],', '')
  .replace(
    'command:["taptap-maker",...args.map(quote)]',
    'command:["pnpm run maker",...args.map(quote)]',
  )
  .replaceAll(
    '此版本由插件管理，请通过插件市场更新。',
    '请在 maker-ts 工作区更新锁定的 Maker 版本并重新构建。',
  )
  .replaceAll('taptap-maker svg ', 'pnpm run maker svg ')
  .replaceAll('taptap-maker git ', 'pnpm run maker git ')
  .replaceAll(
    'taptap-maker preview install --web --target-dir <PROJECT_ABSOLUTE_PATH>',
    'pnpm run maker runtime install --target web',
  )
  .replaceAll(
    'taptap-maker preview install --target-dir <PROJECT_ABSOLUTE_PATH>',
    'pnpm run maker runtime install',
  )
  .replaceAll('taptap-maker login', 'pnpm run maker login --pat-stdin')
  .replaceAll('taptap-maker init', 'pnpm run maker init')
  .replaceAll(' --target-dir ABSOLUTE_PROJECT', '')
  // Bun 编译版的 argv[1] 指向虚拟源码，工作台需要对磁盘上的启动文件做 stat。
  .replaceAll(
    'fs100.realpathSync(process.argv[1])',
    'fs100.realpathSync(process.versions.bun ? process.execPath : process.argv[1])',
  )
code += [
  'async function withProxy(call){const manager=createMakerRemoteProxyManager();try{return await call(manager)}finally{await manager.closeAll()}}',
  'function workspaceTool(name,input){return withProxy(manager=>invokeMaker(name,input,manager))}',
  'async function closeConsole(){if(workspaceConsole){await workspaceConsole.close();workspaceConsole=undefined}}',
  'const local=Object.fromEntries(Object.entries({ui:runUiCli,canvas:runCanvasCli,svg:runSvgCli,"project-check":runProjectCheckCli,git:runGitCli,image:runImageCli,console:runConsoleCli}).map(([name,run])=>[name,request=>run(request.command[1],request.options,request.positionals)]));',
  'const workspaceContext={json:true};Object.assign(local,{settings:r=>runSettingsCli(r.command[1],r,workspaceContext),apps:r=>runApps(r,workspaceContext),plugin:r=>runPluginLifecycle(r,workspaceContext),logs:r=>runLogsWatch(r,workspaceContext)});',
  'const workspaceScope=new WorkspaceScope();function invokeLocal(request,dispatch){return workspaceScope.run(dispatch,()=>local[request.command[0]](request))}',
  'export {BOOLEAN_OPTIONS as booleanOptions,descriptions,workspaceDeclarations as declarations,invokeLocal,createConsoleExecutor,executePreviewOperation,executeQrcodeCommand,PreviewOwner,runPatSet,closeConsole,parseArgs,runInit,listMakerTools,workspaceTool,inspectMakerProjectHealth,inspectMakerProjectInitialization,previewInstallation,runSkillValidation,generateResourceMeta,VERSION4 as version};',
].join('\n')

const output = 'templates/game/.maker/vendor'
mkdirSync(output, { recursive: true })
const result = await build({
  stdin: {
    contents: code,
    sourcefile: '@taptap/maker/dist/maker.js',
    resolveDir: dirname(fileURLToPath(import.meta.url)),
  },
  write: false,
  platform: 'node',
  target: 'node24',
  format: 'cjs',
  bundle: true,
  minify: true,
  legalComments: 'eof',
})
writeFileSync(join(output, 'maker.bundle'), result.outputFiles[0]!.contents)
for (const file of ['LICENSE', 'THIRD_PARTY_NOTICES.md'])
  copyFileSync(join(dirname(source), '..', file), join(output, file))
