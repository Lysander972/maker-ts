# 新建、绑定或恢复

## 云端容器

宿主管理当前项目和鉴权。用 `npx --yes=false maker-ts maker doctor` 核对项目配置，需要补齐文件时运行 `npx --yes=false maker-ts init`。在线预览见[源码与游戏交付](git.md)。

## 本地工作区

在 TS 游戏工作区根目录操作。克隆后运行 `npm ci --include=dev`，用 `npx --yes=false maker-ts --help` 确认工作区 CLI。空目录先运行 `npx --yes maker-ts@latest init`，再用 `npm install --save-dev --include=dev maker-ts@latest` 安装开发依赖。首次连接且本机缺少登录信息时，通过标准输入向 npx --yes=false maker-ts maker login --pat-stdin 提供 PAT。用 npx --yes=false maker-ts maker apps 查看已有项目。已有绑定运行 npx --yes=false maker-ts init 即可复用或按记录的 appId 恢复。

    npx --yes=false maker-ts init --app-id "<项目 ID>"
    npx --yes=false maker-ts init --create --name "<游戏名>"

按创作者目标选一条。npx --yes=false maker-ts init 自动准备配置与素材目录，绑定时导入已有项目资料。已有游戏也在根目录运行 npx --yes=false maker-ts init 补齐配置。编辑 .project/ 下的 JSON，用 npx --yes=false maker-ts typecheck 检查字段和入口。项目、作者和发布 ID 使用平台分配值。创建成功后核对 npx --yes=false maker-ts maker doctor。若创建中断，先查已有项目 ID，避免重复创建。

普通构建运行 npx --yes=false maker-ts build。需要先恢复再构建时用 npx --yes=false maker-ts build --reinit。
