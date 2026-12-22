# 新建、绑定或恢复

在 TS 游戏工作区根目录操作。首次缺少依赖时运行 pnpm install --frozen-lockfile。首次连接且本机缺少登录信息时，通过标准输入向 maker-ts maker login --pat-stdin 提供 PAT。用 maker-ts maker apps 查看已有项目。已有绑定运行 maker-ts init 即可复用或按记录的 appId 恢复。

    maker-ts init --app-id "<项目 ID>"
    maker-ts init --create --name "<游戏名>"

按创作者目标选一条。项目自动使用锁定版本，固定内层目录，关闭交互、工作台与重复的 IDE 安装。创建成功后核对 maker-ts maker doctor。若创建中断，先查已有项目 ID，避免重复创建。

普通构建运行 maker-ts build。需要先恢复再构建时用 maker-ts build --reinit。
