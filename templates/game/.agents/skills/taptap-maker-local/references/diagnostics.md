# 从 Maker 调用栈定位 TS 源码

先记录复现操作、项目和运行 ID。用 `pnpm run maker version` 核对内置库版本，`pnpm run maker runtime status` 查看引擎。涉及绑定时用 `pnpm run maker status` 核对 appId。

## 先选对日志

- 验证和截图用本次 `.maker/verification/<运行 ID>/`。先看 `result.json` 的错误和下一步，再按 `typescript.log` 中的行列定位。`runtime.log` 逐行保存 JSON，原消息在 `text`。有 `maker-evidence.json` 时查看 `locations`、`sourceHash` 和 `artifactHash`，同时保留对应的视口、帧和场景。
- 交互预览用 `pnpm run maker runtime logs`。工作台与 CLI 使用同一项目调度，编译失败先修复 TS 或 TSX。`pnpm run maker logs watch` 读取绑定项目的云端日志。
- 远端失败按原操作 ID 追查。报告时保留错误、位置、版本与复现步骤，去除 PAT、会话凭据和个人信息。

## 手动映射

`pnpm run maker trace` 读取当前 `build-artifacts/scripts/` 下同次生成的 Lua 和同名 `.lua.map`。单帧直接传入位置。在 Windows 上，为保留原始换行，整段栈直接传给游戏根目录的 CLI 入口。以下是方块消行一次构建的示例，替换成当前项目的日志。

```powershell
$stack = @'
scripts/board.lua:320
scripts/board.lua:327:11
scripts/main.lua:172
engine.lua:3
'@
node bin/maker-ts.ts trace "$stack"
```

```text
src/board.ts:38:5 [scripts/board.lua:320]
src/board.ts:45:12 [scripts/board.lua:327:11]
src/main.ts:111:13 [scripts/main.lua:172]
engine.lua:3
```

从栈顶的 `Board.fits` 查碰撞条件，再查 `Board.landing` 传入的行号和 `paint` 如何使用落点。方括号保留原始位置。脚本位置也支持 `[string "board"]:320`。有列号时完整保留，省略列时取本行首个非空白字符。只接受生成行相同的映射，未匹配的脚本位置与引擎帧原样输出。

Source Map 还原已有帧的源码位置。调用顺序取自原始栈。若已重建，优先查旧运行的 `typescript.log` 和证据，避免用新映射解释旧日志。改源码后按原场景复验。
