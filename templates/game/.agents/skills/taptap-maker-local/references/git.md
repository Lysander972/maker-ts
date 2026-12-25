# 源码与游戏交付

在 TS 游戏工作区根目录用 git status --short 查看 TS、TSX、资源、配置及需求的改动。maker-ts 自动构建并提交完整仓库，无需进入产物目录。

云端工作区有未提交改动时，按拒推路径运行 `npx --yes=false maker-ts maker doctor --cloud-diff .project/project.json`。将需要保留的发布资料写入 `.project/project.json`。明确要处理冲突并上传时，运行 `npx --yes=false maker-ts maker submit --commit-cloud .project/project.json`，替换为实际路径。它只提交指定路径的云端改动，随后按官方流程同步。

Linux 项目根目录存在 `.cli/UrhoXRuntime` 时，`npx --yes=false maker-ts build` 在编译成功后调用平台 build 刷新 `dist/`。云端需要提交时使用 `npx --yes=false maker-ts maker submit --message "说明"`，只在当前仓库提交，保留 Git 钩子，无需推送。

在本地，创作者要求远端构建时，运行 npx --yes=false maker-ts maker submit。它先构建、自检并补齐缺失的 .meta，保留已有 UUID，再直接在游戏根目录同步完整仓库。远端领先时快进，分叉时按官方流程合并。遇到冲突时用 git status 查看，手动处理冲突并提交后再继续。推送被拒时保留本地提交，按返回的原因处理。手机测试用 npx --yes=false maker-ts maker qrcode，按实际屏幕方向传入 --orientation portrait 或 --orientation landscape。查看反馈用 npx --yes=false maker-ts maker feedback，默认只读，授权标记后传 --mark-processed。
