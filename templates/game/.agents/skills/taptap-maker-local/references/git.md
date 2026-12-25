# 源码与游戏交付

在 TS 游戏工作区根目录用 git status --short 查看 TS、TSX、资源、配置及需求的改动。

maker-ts 自动识别并适配远端和本地开发环境。两种环境都在游戏根目录使用 `npx --yes=false maker-ts build` 构建，需要提交时使用 `npx --yes=false maker-ts maker submit --message "说明"`。

- **已在远端工作区开发**（Linux 且项目根目录存在 `.cli/UrhoXRuntime`）时，先用工作区 CLI 编译。成功后按输出的 JSON 调用会话中宿主 Maker MCP 的 `build`，默认参数为 `{"scriptsPath":"build-artifacts/scripts","entry":"main.lua"}`。双端入口按 CLI 输出的 `entry_client` 和 `entry_server` 传入。以本次成功回执和 `dist/latest.json` 核对在线预览。编译失败先修复源码。`maker submit` 只提交当前仓库，无需执行 `git push` 或额外同步。
- **在本地开发**时，`build` 只生成本地编译产物。要把改动同步到远端，需要提交并推送。`maker submit` 会自动完成提交、同步、推送和远端构建，无需再手动推送。

在本地推送时，如果远端工作区有未提交改动，按拒推路径运行 `npx --yes=false maker-ts maker doctor --cloud-diff .project/project.json`。将需要保留的发布资料写入 `.project/project.json`。明确要处理冲突并上传时，运行 `npx --yes=false maker-ts maker submit --commit-cloud .project/project.json`，替换为实际路径。它只提交指定路径的云端改动，随后按官方流程同步。

在本地，创作者要求远端构建时，运行 npx --yes=false maker-ts maker submit。它先构建、自检并补齐缺失的 .meta，保留已有 UUID，再直接在游戏根目录同步完整仓库。远端领先时快进，分叉时按官方流程合并。遇到冲突时用 git status 查看，手动处理冲突并提交后再继续。推送被拒时保留本地提交，按返回的原因处理。手机测试用 npx --yes=false maker-ts maker qrcode，按实际屏幕方向传入 --orientation portrait 或 --orientation landscape。查看反馈用 npx --yes=false maker-ts maker feedback，默认只读，授权标记后传 --mark-processed。
