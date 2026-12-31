# 新建、绑定或恢复

已有原版 Maker 工程，在根目录运行一次 `npx --yes maker-ts@latest init`。本地复用已有绑定，云端沿用宿主项目，自动清理旧指南并安装开发依赖。已安装的 TS 游戏工作区用 `npm run init` 补齐文件，用 `npm run doctor` 查看接管状态。原有 Lua 玩法保留在 `scripts/`，迁入时将玩法改写到 `src/`。

## 云端容器

宿主管理当前项目和鉴权。用 `npm run doctor` 核对项目配置，需要补齐文件时运行 `npm run init`。在线预览见[源码与游戏交付](git.md)。

## 本地工作区

在 TS 游戏工作区根目录操作。克隆后运行 `npm ci --include=dev`，用 `npm run help` 确认工作区 CLI。空目录先运行 `npx --yes maker-ts@latest init`，再用 `npm install --save-dev --include=dev maker-ts@latest` 安装开发依赖。首次连接且本机缺少登录信息时，通过标准输入向 npm run maker -- login --pat-stdin 提供 PAT。用 npm run maker -- apps 查看已有项目。已有绑定运行 npm run init 即可复用或按记录的 appId 恢复。

    npm run init -- --app-id "<项目 ID>"
    npm run init -- --create --name "<游戏名>"

按创作者目标选一条。npm run init 自动准备配置与素材目录，绑定时导入已有项目资料。已有游戏也在根目录运行 npm run init 补齐配置。编辑 .project/ 下的 JSON，用 npm run typecheck 检查字段和入口。项目、作者和发布 ID 使用平台分配值。创建成功后核对 npm run doctor。若创建中断，先查已有项目 ID，避免重复创建。

普通构建运行 npm run build。需要先恢复再构建时用 npm run build -- --reinit。
