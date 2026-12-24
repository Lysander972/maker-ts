# 新建、绑定或恢复

在本地或远端终端先运行 `maker-ts --help`。命令缺失时运行 `npm install -g maker-ts`。在 TS 游戏工作区根目录操作。首次缺少依赖时运行 pnpm install --frozen-lockfile。首次连接且本机缺少登录信息时，通过标准输入向 maker-ts maker login --pat-stdin 提供 PAT。用 maker-ts maker apps 查看已有项目。已有绑定运行 maker-ts init 即可复用或按记录的 appId 恢复。

    maker-ts init --app-id "<项目 ID>"
    maker-ts init --create --name "<游戏名>"

按创作者目标选一条。maker-ts init 自动准备配置与素材目录，绑定时导入已有项目资料。已有游戏也在根目录运行 maker-ts init 补齐配置。编辑 .project/ 下的 JSON，用 maker-ts typecheck 检查字段和入口。项目、作者和发布 ID 使用平台分配值。创建成功后核对 maker-ts maker doctor。若创建中断，先查已有项目 ID，避免重复创建。

普通构建运行 maker-ts build。需要先恢复再构建时用 maker-ts build --reinit。
