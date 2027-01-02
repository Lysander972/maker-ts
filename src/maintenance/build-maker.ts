import { Option } from 'static-oop-for-aot'
import { AssetConfig } from '../compiler/AssetConfig.ts'
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { build, type BuildResult, type OutputFile } from 'esbuild'

class MakerBuildError extends Error {
  private readonly label: string = 'MakerBuildError'
  public override get name(): string {
    return this.label
  }
  public constructor(message: string) {
    super(message)
  }
}
/**
 * 1.0.1 只发布一个压缩后的可执行入口。固定原件后在构建期裁剪，不改安装目录。
 * @need implementation: impl-maker-workspace-commands
 * @need implementation: impl-cli-runtime-workflows
 */
interface BundleOptions {
  write: false
}
/**
 * @need implementation: impl-asset-build
 */
class MakerBuild {
  private constructor() {}
  public static async run(source: string, directory: string): Promise<void> {
    let code: string = readFileSync(source, 'utf8')
    if (
      createHash('sha256').update(code).digest('hex') !==
      'a0f6609ee127583e21e07425cdbf7da488e677f1b579d8cac173432e71053f87'
    )
      throw new MakerBuildError('Maker 发行文件已变更，需核对构建补丁与库接口')

    const cloudBlocked: string =
      'case"cloud_workspace_blocked":return "云端工作区有未提交改动。用 npm run maker -- doctor --cloud-diff <路径> 查看差异。保留所需内容后，用 npm run maker -- submit --commit-cloud <路径> 提交该路径的云端改动并按官方流程同步，冲突时手动解决。";'
    const patches: [string, string, string][] = [
      // 游戏仓库跟踪 .maker-mcp/config.json，保存绑定时保留写入配置，移除上游的通配忽略规则。
      [
        ',fs.writeFileSync(path.join(getProjectConfigDir(projectRoot),".gitignore")',
        '}function getProjectMarkerDirName()',
        '',
      ],
      // 去掉独立应用启动、信号处理和默认 stdio 服务。
      ['installCrashLogging();async function main()', 'function installCrashLogging()', ''],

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
        'function emit(ctx,step,message,data,status="ok"){',
        'function emitProgress(ctx,step,progress)',
        'function emit(ctx,step,message,data){if(!ctx.silent)ctx.write({step,message,data})}',
      ],
      // 鉴权完成后直接复用官方的快进、合并、普通推送与冲突处理。测试从同一入口接入本地远端。
      // 双参数调用用于本地远端，官方鉴权入口另行传入平台项目身份。
      [
        'let pulledFromRemote=!1,remoteSyncStatus=await inspectMakerRemoteSyncStatus(cwd);',
        'if(remoteSyncStatus.status==="needs_pull")',
        'return submitWorkspace(cwd,options3,project)}async function submitWorkspace(cwd,options3,project={}){if(!isOwnGitRoot(cwd))throw new Error("请在游戏仓库根目录提交");let pulledFromRemote=!1,remoteSyncStatus=await inspectMakerRemoteSyncStatus(cwd);',
      ],
      [
        // 云端拒推说明带有 Authorization 请求头示例，先识别明确的工作区阻塞。
        'function classifyGitFailure(message){return',
        '/ENOENT|cannot find|spawn git',
        'function classifyGitFailure(message){if(isCloudWorkspaceBlockedMessage(message))return "cloud_workspace_blocked";return',
      ],
      [
        '?"auth":isCloudWorkspaceBlockedMessage(message)?"cloud_workspace_blocked":',
        'getMakerGitRetryDecision(message).retry?',
        '?"auth":',
      ],
      [
        'function nextActionForFailure(classification){let remoteDiagnosis=',
        'switch(classification){case"git_missing"',
        'function nextActionForFailure(classification){const remoteDiagnosis="本地提交已保留。请根据远端错误处理后重试 npm run maker -- submit。";',
      ],
      [
        'case"cloud_workspace_blocked":return`云端工作区阻塞推送',
        'case"merge_conflict":return',
        cloudBlocked,
      ],
      [
        'case"cloud_workspace_blocked":return"本地提交已经保留',
        'case"merge_conflict":return',
        cloudBlocked,
      ],
      // 引擎安装与状态查询只使用本机目录和安装锁。其余预览动作沿用官方绑定检查。
      [
        'function previewProject(targetDir){',
        'if(!targetDir||!path35.isAbsolute(targetDir))',
        'function previewProject(targetDir,requireBinding=true){',
      ],
      [
        'if(!fs29.statSync(project).isDirectory()||!loadProjectConfig(project))',
        'throw new Error("Preview requires a bound Maker project',
        'if(!fs29.statSync(project).isDirectory()||(requireBinding&&!loadProjectConfig(project)))',
      ],
      [
        'let project=previewProject(typeof options3.target_dir=="string"?options3.target_dir:"");',
        'if(action==="ui")result=await handlePreviewUiCommand',
        'let project=previewProject(options3.target_dir,action!=="status"&&action!=="install");',
      ],
      // Linux 开发套件随项目提供引擎，状态查询与 Web 验收资源检查共用同一位置。
      [
        'function previewInstallation(project){',
        'let filename4=path54.join(runtimeDirectory(),"installation.json")',
        `function previewInstallation(project){
      if(process.platform==="linux"){
        const executable=path54.join(project,".cli","UrhoXRuntime");
        try{
          fs48.accessSync(executable,fs48.constants.X_OK);
          if(fs48.statSync(executable).isFile())return {install_state:"ready",executable};
        }catch(error){if(!["ENOENT","EACCES","ENOTDIR"].includes(error.code))throw error}
        return {install_state:"missing"};
      }`,
      ],
      [
        'async function withWebRuntimeFileLock(action){',
        'async function withWebRuntimeInstallLock(action)',
        'async function withWebRuntimeFileLock(action){return WebRuntimeInstall.run(path40.join(webRuntimeDirectory(),"installation.lock"),action,claimRecoveryMutex,processPresence)}',
      ],
      // 无头运行需要 Autoload 中的 UI 库。复用官方安装器的下载、摘要校验及解压流程。
      [
        'let webRuntime=await installWebRuntime(project,controller.signal,options3.update===!0,onOutput,onProgress);',
        'return{ok:!0,protocol_version:1,project_realpath:project,target:"web",install_state:',
        `let webRuntime=await installWebRuntime(project,controller.signal,options3.update===!0,onOutput,onProgress);
    if(ValidationResources.native(Option.fromUndefined(previewInstallation(project).executable)).isNone())
      await installValidationResources(webRuntime.directory,controller.signal,WEB_RUNTIME_ENGINE_CDN,
        downloadToFile,engineAssetFileName,async directory=>{
          const release=await fetchRuntimeRelease(controller.signal,"windows");
          const archive=await downloadRuntimeArchive(release,"win32",directory,controller.signal,{onOutput,onProgress});
          await extractRuntimeArchive(archive.archivePath,directory,controller.signal,false,true);
          fs48.unlinkSync(archive.archivePath);
        });`,
      ],
      [
        'async function fetchRuntimeRelease(signal){let platform=',
        'if(!platform)return;',
        'async function fetchRuntimeRelease(signal,platform=process.platform==="darwin"?"macos":process.platform==="win32"?"windows":void 0){',
      ],
      // 跨区查询发行清单时 CI 超过上游的 5 秒限制，保留原有取消和摘要检查。
      [
        'let timeout=setTimeout(abort,5e3);try{let response=await fetch(CDN+',
        '"/"+platform+"/latest.json"',
        'let timeout=setTimeout(abort,3e4);try{let response=await fetch(CDN+',
      ],
      // 已编译产物直接交给引擎，移除独立生成器、预览准备脚本及其调用入口。
      [
        ',PREVIEW_BUILDER_DIGEST="',
        'import{createHash as createHash11}from"node:crypto";function renderLiveDevEntryShim',
        '}});',
      ],
      [
        'function materializePreviewBuilder(){',
        'var PREPARE_FINGERPRINT_FILE,PREPARE_IO_CONCURRENCY,init_prepare=',
        '',
      ],
      [
        'init_builderSource();init_localBuilder();',
        'init_liveDevBridge();init_assets();init_diagnosticRedaction();',
        '',
      ],
      ['var RESOURCE_META_RUNNER,init_resourceMetaSource=', 'import fs51 from"node:fs";', ''],
      [
        'init_prepare();init_builderSource();init_python();init_recoveryMutex();init_resourceMetaSource();',
        'RESOURCE_META_TOOL={name:"generate_resource_meta"',
        'init_builderSource();init_recoveryMutex();',
      ],
      [
        'description:"Generate missing UrhoX resource .meta files and their UUIDs',
        'inputSchema:{type:"object",additionalProperties:!1,required:["target_dir","paths"]',
        'description:"为游戏资源补齐缺失的 .meta，保留已有 UUID。",',
      ],
      [
        'else if(action==="prepare")result=await withPreviewLock(project,async()=>',
        'else if(action==="status")result=await previewStatus(project)',
        '',
      ],
      // 模型下载直接复用官方引擎安装模块的进程内 ZIP 解压。
      [
        'extractZip(archive.absolutePath,targetAbsolutePath,"3D model asset")',
        ';let entrypointExtension=stringField2(options3.modelFile.entrypointExtension)',
        'await extractRuntimeArchive(archive.absolutePath,targetAbsolutePath)',
      ],
      // 只取官方开发包响应，交由同一发行包内的 yauzl 在内存读取。
      [
        'let tempDir=fs14.mkdtempSync(path16.join(os3.tmpdir(),"taptap-maker-ai-dev-kit-"))',
        'response=await fetchWithTimeout(fetchImpl,url2,{},timeoutMs,"AI dev kit download")',
        'let ',
      ],
      [
        'return fs14.writeFileSync(zipPath,payload2),extractZip(zipPath,tempDir)',
        'function extractZip(zipPath,targetDir,label2=',
        'return payload2}',
      ],
      ['PYTHON_ZIP_EXTRACT_SCRIPT=String.raw', 'AiDevKitSkillInstallerError=class', ''],
      ['function getMakerPythonConfigPath(){', 'function hasMakerPluginDistribution(', ''],
      [
        'function luaLspPresentation(status) {',
        'function luaCheckSummary(task, checking = false)',
        'function luaLspPresentation(){return {label:"工作区检查",status:"工作区检查",detail:"按 TS 游戏工作区配置检查源码",nextAction:"maker-ts check",tone:"good"}}',
      ],
      // 去掉资源交付和状态查询中的环境探测和自动安装入口。
      [
        'if(delivery&&delivery.steps.meta!=="done"){let python=await checkMakerPythonEnvironmentAsync();',
        'return status}importArchive(record12,manifest,base,designPng)',
        '',
      ],
      [
        'if(!(await checkMakerPythonEnvironmentAsync(signal)).ready)delivery.steps.meta="blocked"',
        'try{let result=await generateResourceMeta({target_dir:this.root,paths:[delivery.directory]}',
        '',
      ],
      [
        'if(suffix==="canvases/python/setup"&&method==="POST")',
        'if(suffix==="canvases/recognition-models"&&method==="GET")',
        '',
      ],
      [
        'if(auto&&status.delivery?.steps.meta==="blocked"&&options3.store.setupPython',
        'if(deliveries.set(groupId,{key:deliveryKey(found.members),value:status})',
        '',
      ],
      ['setupPython:()=>request2("/canvases/python/setup"', 'uiEditorUrl:file2=>', ''],
      [
        'python=checkMakerPythonEnvironment(),luaLsp=checkMakerLuaLspEnvironment({pythonEnvironment:python}),',
        'packageUpdateStatus=await getMakerPackageUpdateStatus',
        '',
      ],
      [
        `\`- python: \${python.status}\``,
        'workbenchSummaryLine,workflowPreferencesSummaryLine',
        '',
      ],
      [
        'formatMakerPythonEnvironmentStatus(python),"",formatMakerLuaLspEnvironmentStatus(luaLsp),',
        '"",packageUpdateText,',
        '',
      ],
      // 最终构建只在产物目录内调用官方请求校验和项目写锁。
      [
        ',temporary;try{let python=await checkMakerPythonEnvironmentAsync(signal);if(!python.ready||!python.python)throw new Error("Python 环境未就绪',
        'var RESOURCE_META_TOOL,init_resourceMeta=',
        ';try{return {...new MakerMetadata(root2).generate(args.paths),generatorCommit:PREVIEW_BUILDER_COMMIT}}finally{await release()}}',
      ],
      [
        'if(ctx.json){writeJson3(projects);return}',
        'async function runLogin(parsed,ctx)',
        'const sorted=sortProjectsByRecentActivity(projects);ctx.write(showAll?sorted:sorted.slice(0,MAKER_PROJECT_DEFAULT_TEXT_LIMIT))}',
      ],
      // 已编译工程直接用 Runtime 的本地目录模式，保留官方验证与截图报告。
      // Linux 开发套件使用工具模式，只有截图需要 Mesa 离屏渲染。交互试玩保留官方平台限制。
      [
        'if(requireManifestPreviewPlatform(),',
        'signal.aborted)throw new Error("CANCELLED");await requireNoActiveValidationRuntime(project,run2.run_id)',
        'const linux=process.platform==="linux";if(!linux)requireManifestPreviewPlatform();if(',
      ],
      [
        'await probeRuntime(executable,signal),external||ensurePreviewRuntimeResources(executable);',
        'let identity3={protocol_version:1,project_realpath:project,session_id:run2.run_id',
        'const runtime=await probeRuntime(executable,signal);if(!external)ensurePreviewRuntimeResources(executable);',
      ],
      [
        'args.push("-skip_login","-p=Res","-log=info","-w","-width="+width,"-height="+height)',
        ',server&&args.push(...previewNetworkArgs(server))',
        `linux?args.push("-tool_mode","-log=info",...(capture2?["-graphicssurfaceless"]:[]),"-x",String(width),"-y",String(height)):
      args.push("-skip_login","-p=Res","-log=info","-w","-width="+width,"-height="+height)`,
      ],
      [
        'writePrivateJson(invocationPath,{executable,args:sanitizeDiagnosticValue(args)',
        ',cwd:source2}),updateValidationRun',
        'writePrivateJson(invocationPath,{executable,runtime_version:runtime.runtime_version,args:sanitizeDiagnosticValue(args)',
      ],
      [
        'env:process.platform==="win32"?selectWindowsBackgroundEnvironment(process.env):process.env}),append=line=>{screenshot?.observe(line)',
        ',lua.observe(line),appendLog(',
        'env:linux&&capture2?MakerEnvironment.linuxScreenshot():process.platform==="win32"?selectWindowsBackgroundEnvironment(process.env):process.env}),append=line=>{screenshot?.observe(line)',
      ],
      [
        'if(classification.preparation_required?(preparation=await preparePreviewProject(project,directory3,signal,options3.entry',
        'await requirePlainPreviewSource(project,signal),signal.aborted',
        'if(',
      ],

      [
        'if(classification.preparation_required?(assets=await startPreviewAssetServer(source2,signal),cache2=openPreviewDownloadCache(path60',
        'args=[runtimeEntry,"-tapcode_dir="+source2]',
        'if(',
      ],
      // 证据由工作区直接持有。保留官方目录互斥和真实会话检查。
      [
        'async function historyRoot(project,create=!1){',
        'async function runDirectory(project,id2)',
        'async function historyRoot(project,create=false){const root=path52.resolve(project,"_build/verification");if(create)await fs47.promises.mkdir(root,{recursive:true});return root}',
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
      // 发给服务的参数中不包含工作区保存路径。直接返回已脱敏的构建数据与错误。
      [
        'let toolResult={isError:!isMakerBuildActivitySuccessful(result.mode),content:[{type:"text",text:formatBuildResult(result,progressSummary)}]}',
        ';return reportMakerMcpActivityFromPromise(contextPromise,{toolName:name,requestId:extra.requestId,durationMs:Date.now()-startedAt,success:isMakerBuildActivitySuccessful(result.mode)',
        'let toolResult={isError:!isMakerBuildActivitySuccessful(result.mode),content:[],structuredContent:sanitizeRemoteDiagnosticValue(result)}',
      ],
      [
        'let result=await callRemoteProxyTool({targetDir:proxyProject.targetDir,name,args:remoteArgs,',
        'progressToken:request2.params._meta?.progressToken,extra,manager:remoteProxyManager',
        'let result=await callRemoteProxyTool({targetDir:proxyProject.targetDir,name,args:remoteArgs,destination,',
      ],
      // 复用官方工具处理器、代理鉴权、会话和重试逻辑，在内存中传递请求。
      [
        'async function startMakerMcpServer(){',
        'if(name==="maker_build_current_directory"){let args=request2.params.arguments',
        'async function invokeMaker(name,input,remoteProxyManager,destination){const access=await resolveMakerMcpAccessState(getMakerEnvironment(void 0,input.target_dir));if(access.blocked)throw new Error(access.message);const request2={params:{name,arguments:input}},extra={},listClientRoots=undefined;try{',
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
        ',pidFile=path126.join(runtimeDir,"watcher.pid"),replacedWatcher=',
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
        'periodicChecks.start();let luaLspStatus=()=>({ready:false,status:"managed",version:null,nextAction:"maker-ts check"}),',
      ],
      [
        'fetchRuntimeRelease:signal=>fetchRuntimeRelease(signal),fetchWebRuntimeRelease:signal=>fetchWebRuntimeRelease(signal),html:getConsoleHtml2()',
        'historyFile:path110.join(home(),"tasks.json")',
        'html:getConsoleHtml2(),version:VERSION3,packageRoot:path110.resolve(process.cwd()),distribution:"maker-ts",',
      ],
      // 所有工作台动作交回工作区。上游只持有预览会话和原生操作。
      [
        'function createConsoleExecutor(options3){',
        'var init_executor=',
        'function createConsoleExecutor({previewOwner,dispatch}){return task=>dispatch(task,previewOwner)}',
      ],
      [
        'async function executeBuildCommand(directory3,injected)',
        'init_qrcodePreflight();init_qrcodeInteraction();init_git2();init_projects();async function executeQrcodeCommand(',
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
        'let prepared=loadPreparedAssets(source2,web,projectRoot),',
        'prefix=web?"/game/":',
        'let files=workspaceWebFiles(source2),engineManifestKey;const mappedProjectRoot=source2,webRuntimeBundle=web.runtimeBundle,liveDevHub=createLiveDevHub(source2,files.values());webRuntimeBundle.indexJsContent=workspacePlayer(webRuntimeBundle.indexJsContent);let rebuilding,buildNumber=0,',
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
        'let child;try{this.launching();const runtimeArgs=[entry,"-tapcode_dir="+workspaceRuntimeRoot(source2)];',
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
        "next_action:'当前项目未连接画布。'",
      ],
      // 保留上游 stdin 登录实现，只移除 CLI 分派入口。
      ['async function runMakerCli(argv)', 'function runPluginLifecycle(parsed,ctx)', ''],
    ]
    for (const [start, end, replacement] of patches) {
      const from: number = code.indexOf(start)
      const to: number = code.indexOf(end, from + start.length)
      if (from < 0 || to < 0) throw new MakerBuildError('Maker 补丁位置缺失 ' + start)
      code = code.slice(0, from) + replacement + code.slice(to)
    }

    // 云端容器由宿主注入官方代理配置，仍复用同一 TapTapMCPProxy、重试、进度和回执处理。
    const containerProxy: string = `if(process.env.PROXY_CONFIG){let containerConfig;try{containerConfig=JSON.parse(process.env.PROXY_CONFIG);validateConfig(containerConfig)}catch(error){throw new MakerBuildContextError('PROXY_CONFIG 无效: '+(error instanceof Error?error.message:String(error)))}let projectRoot=path111.resolve(options3.targetDir),tenant=containerConfig.tenant,server=containerConfig.server;if(!tenant?.project_id||!tenant?.user_id||!server?.url)throw new MakerBuildContextError('PROXY_CONFIG 缺少 tenant.project_id、tenant.user_id 或 server.url');let proxyConfigJson=JSON.stringify(applyDefaults({...containerConfig,options:{...containerConfig.options,verbose:!0,tool_call_timeout:36e5,reset_timeout_on_progress:!0,force_inject_progress_token:!0,disable_standalone_sse:!0,replayable_tools:['build']}}));return {projectRoot,serverUrl:server.url,env:server.env||'production',projectId:tenant.project_id,projectPath:tenant.project_path||tenant.project_id+'/workspace',userId:tenant.user_id,proxyConfigJson,envVars:{PROXY_CONFIG:proxyConfigJson}}}`
    const proxyContextStart: string = 'function createRemoteProxyContext(options3){'
    if (!code.includes(proxyContextStart)) throw new MakerBuildError('Maker 容器代理上下文缺失')
    code = code.replace(proxyContextStart, proxyContextStart + containerProxy)

    // 提取上游下载段，让桌面安装和 Web 验收资源共用缓存检查、断点续传及 SHA-256 校验。
    const downloadStart: number = code.indexOf(
      'fs48.mkdirSync(downloadsDir,{recursive:!0,mode:448});let archiveName=',
    )
    const downloadEnd: number = code.indexOf(
      'let staging=path54.join(directory3,"runtime-"+randomUUID12());',
      downloadStart,
    )
    if (downloadStart < 0 || downloadEnd < 0) throw new MakerBuildError('Maker 安装包下载入口缺失')
    const download: string = code.slice(downloadStart, downloadEnd)
    code =
      code.slice(0, downloadStart) +
      'const {archivePath,archiveSha256}=await downloadRuntimeArchive(release,platform,downloadsDir,signal,callbacks,emit2);' +
      code.slice(downloadEnd) +
      `\nasync function downloadRuntimeArchive(release,platform,downloadsDir,signal,callbacks,emit2){
    ${download.replace('emit2("download"', 'emit2?.("download"')}
    return {archivePath,archiveSha256}
  }\n`

    // 绑定、Git 和配置使用同一根目录。运行时仅从编译目录检索资源。
    code = code
      .replace('isOwnGitRoot(target)&&hasGitHead(target)', 'isOwnGitRoot(target)')
      .replaceAll('"../assets"', '"../built-assets"')
      // 上游将服务目录写死在路径拼接、资源引用与画布校验中，三处必须一致。
      .replaceAll('".maker"', '"_build"')
      .replaceAll('".maker/', '"_build/')
      .replaceAll('.maker/canvases/', '_build/canvases/')
      .replaceAll('.maker/svg-canvases', '_build/svg-canvases')
      .replaceAll('[.]maker/canvases/', '_build/canvases/')
      .replaceAll('[.]maker\\/canvases', '_build\\/canvases')
      .replaceAll('\\.maker\\/canvases', '_build\\/canvases')
    const workspacePaths: [string, string][] = [
      [
        'args=[runtimeEntry,"-tapcode_dir="+source2]',
        'args=[runtimeEntry,"-tapcode_dir="+workspaceRuntimeRoot(source2)]',
      ],
      [
        '"../schemas/settings.schema.json"',
        '"../node_modules/maker-ts/src/compiler/schemas/settings.schema.json"',
      ],
      ['for(let name of["scripts","assets"])', 'for(let name of["scripts","built-assets"])'],

      [
        'scriptOption(project,options3,"entry")??projectEntry(project)',
        'scriptOption(options3.case_root??project,options3,"entry")??projectEntry(project)',
      ],
      [
        'let source2=project,runtimeEntry=entry;',
        'let source2=options3.case_root??project,runtimeEntry=entry;',
      ],
    ]
    for (const [sourcePath, outputPath] of workspacePaths) {
      if (!code.includes(sourcePath))
        throw new MakerBuildError('Maker 路径补丁位置缺失 ' + sourcePath)
      code = code.replace(sourcePath, outputPath)
    }
    code +=
      '\nimport {WebRuntimeInstall} from "../infrastructure/web-install.ts";\nimport {ValidationResources} from "../infrastructure/maker-web.ts";const {workspaceRuntimeRoot,workspaceWebFiles,workspacePlayer,installValidationResources}=ValidationResources;\n'
    code += '\nexport {webRuntimeInstallation,readPreviewRecord};\n'
    code += '\nimport {MakerMetadata} from "../infrastructure/maker-meta.ts";\n'
    code +=
      '\nimport {Option} from "static-oop-for-aot";\nimport {MakerEnvironment} from "#maker-environment";\n'
    code += 'import {MakerOutput} from "../application/maker/output.ts";\n'
    code = code
      .replaceAll(
        'JSON.stringify(sanitizeDiagnosticValue(progress))',
        'MakerOutput.makerText(sanitizeDiagnosticValue(progress))',
      )
      .replace(
        'JSON.stringify(sanitizeDiagnosticValue({...progress,phase:"qrcode"',
        'MakerOutput.makerText(sanitizeDiagnosticValue({...progress,phase:"qrcode"',
      )
      .replace(
        '{isError:!0,content:[{type:"text",text:formatToolException(name,error2)}]}',
        'workspaceFailure(error2)',
      )
      .replace(
        'indent(formatUnknownForDiagnostics(sanitizeRemoteProxyToolResult(result)))',
        'indent(MakerOutput.makerText(sanitizeRemoteProxyToolResult(result)))',
      )

    // 下载与登记使用同一个结果路径。固定版本的写入点缺失时终止打包。
    const assetPatches: [string, string][] = [
      [
        'fs26.writeFileSync(absolutePath,Buffer.from(await response.arrayBuffer()))',
        'fs26.writeFileSync(absolutePath,Buffer.from(await response.arrayBuffer()),{flag:"wx"})',
      ],
      [
        'fs48.createWriteStream(target,{mode})',
        'fs48.createWriteStream(target,{mode,flags:model?"wx":"w"})',
      ],
      [
        'payload:parsed,now:options3.now??new Date,fetchImpl:',
        'payload:parsed,destination:options3.destination,now:options3.now??new Date,fetchImpl:',
      ],
      [
        'let parsed=JSON.parse(text4);return typeof parsed=="object"',
        'let parsed=JSON.parse(text4);while(typeof parsed==="string")parsed=JSON.parse(parsed);return typeof parsed=="object"',
      ],
      [
        'relativeDir:"assets/image",extension:"png",now:options3.now,',
        'relativeDir:"assets/image",destination:options3.destination,extension:"png",now:options3.now,',
      ],
      [
        'relativeDir:"assets/audio",extension:extensionFromUrl(stringField2(music.audioUrl))',
        'relativeDir:"assets/audio",destination:options3.destination,extension:extensionFromUrl(stringField2(music.audioUrl))',
      ],
      [
        'relativeDir:"assets/video",extension:"mp4"',
        'relativeDir:"assets/video",destination:options3.destination,extension:"mp4"',
      ],
      [
        'existing=findExistingMaterializedVideo(options3.targetDir,{taskId,cdnUrl})',
        'existing=!options3.destination&&findExistingMaterializedVideo(options3.targetDir,{taskId,cdnUrl})',
      ],
      ['!localPath2.startsWith("assets/video/")', '!localPath2.startsWith("assets/")'],
      [
        'async function materializeAsset(options3){if(!options3.url||!options3.baseName)return;',
        'async function materializeAsset(options3){if(!options3.url)return;if(options3.destination)return saveSelectedAsset(options3);if(!options3.baseName)return;',
      ],
      [
        'targetDirectory:expectedDirectory,fileName:suggestedFileName',
        'destination:options3.destination,index:audioFiles.length,targetDirectory:expectedDirectory,fileName:suggestedFileName',
      ],
      [
        'async function materializeAudioAsset(options3){let relativeDir=',
        'async function materializeAudioAsset(options3){if(options3.destination)return saveSelectedAsset(options3);let relativeDir=',
      ],
      [
        'let existing=findExistingCreate3dAssetDelivery({targetDir:options3.targetDir,assetId,remoteUrl})',
        'let existing=!options3.destination&&findExistingCreate3dAssetDelivery({targetDir:options3.targetDir,assetId,remoteUrl})',
      ],
      [
        'targetDirectory=stringField2(options3.modelFile.targetDirectory)',
        'targetDirectory=options3.destination||stringField2(options3.modelFile.targetDirectory)',
      ],
      [
        'modelAssetRoot=path29.resolve(options3.targetDir,MODEL_ASSET_DIRS[0])',
        'modelAssetRoot=path29.resolve(options3.targetDir,options3.destination?"assets":MODEL_ASSET_DIRS[0])',
      ],
      [
        '!isKnownAssetPath(targetDirectory,MODEL_ASSET_DIRS)',
        '!isKnownAssetPath(targetDirectory,options3.destination?["assets"]:MODEL_ASSET_DIRS)',
      ],
      [
        'relativeDir:IMAGE_ASSET_DIRS[0],extension:extensionFromUrl(url2)',
        'relativeDir:options3.destination||IMAGE_ASSET_DIRS[0],extension:extensionFromUrl(url2)',
      ],
      [
        'await extractRuntimeArchive(archive.absolutePath,targetAbsolutePath)',
        'await extractRuntimeArchive(archive.absolutePath,targetAbsolutePath,undefined,true)',
      ],
      [
        'async function extractRuntimeArchive(archivePath,staging,signal){',
        'async function extractRuntimeArchive(archivePath,staging,signal,model=false,resources=false){',
      ],
      [
        'for await(let entry of zipFile.eachEntry()){if(signal?.aborted)',
        'for await(let entry of zipFile.eachEntry()){if(resources&&!(entry.fileName.startsWith("Autoload/")&&entry.fileName.endsWith(".pak")))continue;if(model&&entry.fileName.endsWith(".meta"))continue;if(signal?.aborted)',
      ],
    ]
    for (const [start, replacement] of assetPatches) {
      if (!code.includes(start)) throw new MakerBuildError('Maker 素材补丁位置缺失 ' + start)
      code = code.replace(start, replacement)
    }
    code +=
      '\nimport {MakerDestination} from "../application/maker/destination.ts";\nfunction saveSelectedAsset(options){return materializeAssetAtPath({...options,relativePath:MakerDestination.selected(options.targetDir,options.destination,Option.fromUndefined(options.index),options.extension)})}\n'

    code = code
      .replace(
        '...localBundle?{webRuntimeDir:localBundle.directory}:{}',
        'runtimeBundle:localBundle',
      )
      .replace(
        'if(!closing&&pathname==="/ui-live/leave")',
        'if(!closing&&pathname==="/game/files"){sendJson2([...files.keys()]);return}if(!closing&&pathname==="/game/project.json"){serveLocalFile(request2,response,files.get("/game/.project%2Fproject.json"),false);return}if(!closing&&pathname==="/ui-live/leave")',
      )

      .replace('warnings=repairLocalValidationSkillFilter(project)', 'warnings=[]')
      .replace(
        'cwd:source2,shell:!1,detached:!1,windowsHide:!1',
        'cwd:source2,shell:!1,detached:!1,windowsHide:!0',
      )
    // Runtime 在没有任何 Lua 日志时只宣布文件名，首次写入才创建文件。
    code = code.replace(
      'if(clearInterval(this.timer),!this.filename)return!0;',
      'if(clearInterval(this.timer),!this.filename||(!this.offset&&!fs39.existsSync(this.filename)))return!0;',
    )

    code = code
      .replace('resolveEmbeddedProxyCommand:()=>resolveEmbeddedProxyCommand,', '')
      .replaceAll('init_python();', '')
      .replaceAll('init_luaLsp();', '')
      .replace('"logs","python","lua-lsp","agents"', '"logs","agents"')
      .replace(
        '"- Python and maker-lua-lsp affect local Lua diagnostics, not MCP connection or remote build.",',
        '',
      )

    const tracking: string = 'return reportMakerMcpActivityFromPromise(contextPromise,'

    while (code.includes(tracking)) {
      const from: number = code.indexOf(tracking)
      const to: number = code.indexOf('}),', from)
      if (to < 0) throw new MakerBuildError('未找到上游工具结果')
      code = code.slice(0, from) + 'return ' + code.slice(to + 3)
    }

    code = code.replace(
      'this.closeClientSafely("cleanup")}',
      'return this.closeClientSafely("cleanup")}',
    )

    code = code.replace('pid_file:pidFile,pid:process.pid,...replacedWatcher,', '')

    // 代理鉴权和远端提交保留 Maker 工程。原图、音视频、模型、反馈、映射和云日志属于 TS 游戏工作区。
    code = code
      .replace(
        'materializeRemoteProxyToolAssets({toolName:options3.name,targetDir:proxy.projectRoot,',
        'materializeRemoteProxyToolAssets({toolName:options3.name,targetDir:proxy.projectRoot,destination:options3.destination,',
      )
      .replace(
        'options3.toolName==="generate_image"?normalizeImageReferenceAssetArgs',
        'options3.toolName==="text_to_sound_effect"?{...options3.args,reference_image:rewriteGeneratedAssetReference(options3.targetDir,options3.args.reference_image,readGeneratedAssetRegistry(options3.targetDir),{assetDirs:IMAGE_ASSET_DIRS,mediaKind:"image",maxBytes:5*1024*1024})}:options3.toolName==="generate_image"?normalizeImageReferenceAssetArgs',
      )

    code = code.replace(
      'call:mcp.callRemoteProxyTool,prepare:',
      'call:args=>MakerProxy.run(createMakerRemoteProxyManager(),manager=>callRemoteProxyTool({...args,manager})),prepare:',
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

      .replaceAll(
        '此版本由插件管理，请通过插件市场更新。',
        '请在 maker-ts 工作区更新锁定的 Maker 版本并重新构建。',
      )
      .replaceAll(
        'taptap-maker preview install --web --target-dir <PROJECT_ABSOLUTE_PATH>',
        'npm run maker -- runtime install --target web',
      )
      .replaceAll(
        'taptap-maker preview install --target-dir <PROJECT_ABSOLUTE_PATH>',
        'npm run maker -- runtime install',
      )
      .replaceAll('taptap-maker login', 'npm run maker -- login --pat-stdin')
      .replaceAll('taptap-maker init', 'npm run init')
      .replaceAll(' --target-dir ABSOLUTE_PROJECT', '')
      // Bun 编译版的 argv[1] 指向虚拟源码，工作台需要对磁盘上的启动文件做 stat。
      .replaceAll(
        'fs104.realpathSync(process.argv[1])',
        'fs104.realpathSync(process.versions.bun ? process.execPath : process.argv[1])',
      )
    code += [
      // 代理的恢复建议与脱敏结果分开传递，保留原错误，避免把包装文本和调用栈当作提示。
      `function workspaceFailure(error) {
    if (error instanceof RemoteProxyToolResultError)
      return sanitizeRemoteDiagnosticValue({...error.result, isError:true, recoveryHint:error.recoveryHint})
    const original = error instanceof RemoteProxyToolCallError ? error.originalError : error
    const recoveryHint = error instanceof MakerGitNotFoundError
      ? isGitSpawnDenied(error.environment.spawnErrorCode)
        ? "请排查当前客户端的 Git 子进程启动权限，不要建议重装 Git 或刷新 PAT。"
        : "先安装 Git，确认 git --version 可用后再试。"
      : error.recoveryHint
    return {isError:true,content:[],structuredContent:sanitizeRemoteDiagnosticValue({
      error: original instanceof Error ? original.message : String(original),
      execution_state:error.executionState, recoveryHint
    })}
  }`,
      'export {prepareRemoteProxyToolArgsAsync as prepareWorkspaceArgs,materializeRemoteProxyToolAssets as saveWorkspaceResult};',
      'export {fetchAiDevKitVersions,getAiDevKitDownloadUrl,downloadAndExtractDevKit as downloadDevKit};',
      `import {text as readEntryText} from 'node:stream/consumers';
      export async function readDevKit(bytes,include){
        const archive=await require_yauzl().fromBufferPromise(bytes)
        const files=new Map()
        try{
          for await (const entry of archive.eachEntry())
            if(include(entry.fileName))
              files.set(entry.fileName,await readEntryText(await archive.openReadStreamPromise(entry)))
          return files
        }finally{archive.close()}
      }`,
      'export {getCloudGitStatus,getCloudGitDiff,commitCloudGit};',
      'import {MakerProxy} from "../infrastructure/maker/proxy.ts";',
      'export {submitWorkspace,runApps,runLogsWatch,queryCharacters,createConsoleExecutor,executePreviewOperation,executeQrcodeCommand,PreviewOwner,runPatSet,parseArgs,runInit,listMakerTools,createMakerRemoteProxyManager,invokeMaker,runRemoteBuildCurrentDirectory,inspectMakerProjectHealth,inspectMakerProjectInitialization,previewInstallation,runSkillValidation,generateResourceMeta,VERSION4 as version};',
    ].join('\n')

    await MakerBuild.bundle(directory, code)
  }
  private static async bundle(directory: string, code: string): Promise<void> {
    const result: BuildResult<BundleOptions> = await build({
      stdin: {
        contents: code,
        sourcefile: '@taptap/maker-mcp/dist/maker.js',
        resolveDir: directory,
      },
      write: false,
      platform: 'node',
      target: 'node24',
      format: 'esm',
      external: ['static-oop-for-aot'],
      banner: {
        js: 'import { createRequire as createMakerRequire } from "node:module"; const require = createMakerRequire(import.meta.url);',
      },
      bundle: true,
      minify: true,
      legalComments: 'eof',
    })
    const bundle: Option<OutputFile> = Option.fromUndefined(result.outputFiles[0])
    if (bundle.isNone()) throw new MakerBuildError('esbuild 未生成 Maker 入口')
    writeFileSync('src/infrastructure/maker/maker.bundle', bundle.value.contents)
    writeFileSync(
      'src/compiler/schemas/assets.schema.json',
      JSON.stringify(AssetConfig.jsonSchema(), null, 2) + '\n',
    )
  }
}
await MakerBuild.run(fileURLToPath(import.meta.resolve('@taptap/maker-mcp')), import.meta.dirname)
